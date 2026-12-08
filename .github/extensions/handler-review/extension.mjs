// handler-review: like programmatic/gate.py, but one verdict per handler file.
import { defineWorkflow, joinSession } from "@microsoft/copilot-sdk/extension";
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Handler folder per BookStore language, and which files in it are handlers (no tests, no response helper).
const LAYOUTS = [
    { dir: "internal/handler", ok: (f) => f.endsWith(".go") && !f.endsWith("_test.go") && f !== "response.go" },
    { dir: "src/main/kotlin/bookstore/handler", ok: (f) => f.endsWith("Handler.kt") },
    { dir: "bookstore/handler", ok: (f) => f.endsWith(".py") && !f.startsWith("__") && f !== "response.py" },
    { dir: "src/handler", ok: (f) => f.endsWith(".ts") && f !== "response.ts" },
];

// The reviewer has read-only tools. Custom instructions cannot be switched off from an
// extension (skipCustomInstructions is a session option), so the prompt stays strict.
const REVIEWER_PROMPT =
    "You review one source file against one team rule. Do not edit anything. " +
    'Reply with exactly one JSON object {"file":"...","result":"pass"|"fail","reason":"..."} ' +
    "and no Markdown or other text. A pass has an empty reason; a fail has a non-empty reason.";

const verdictSchema = {
    type: "object",
    required: ["file", "result", "reason"],
    properties: {
        file: { type: "string" },
        result: { type: "string", enum: ["pass", "fail"] },
        reason: { type: "string" },
    },
};

// Same checks as parse_verdict in gate.py: exact keys, pass without a reason, fail with a reason.
function checkReply(reply, file) {
    if (reply === null || typeof reply !== "object" || Array.isArray(reply)) return "no valid JSON reply";
    if (Object.keys(reply).sort().join() !== "file,reason,result") return "reply must contain only file, result and reason";
    if (reply.file !== file) return "reply is about another file";
    if (reply.result !== "pass" && reply.result !== "fail") return "result must be pass or fail";
    if (typeof reply.reason !== "string") return "reason must be a string";
    if ((reply.result === "pass") !== (reply.reason.trim() === "")) return "pass needs no reason; fail needs a reason";
    return null;
}

const handlerReview = defineWorkflow({
    meta: {
        name: "handler-review",
        description:
            "Review every API handler file of the current BookStore folder against rule 1 of " +
            "../programmatic/team-rules.md. Takes no args; returns [{file, result, reason}] where " +
            "result is pass, fail or error.",
        phases: [{ title: "List" }, { title: "Review" }, { title: "Check" }],
        limits: { maxConcurrentSubagents: 4, timeoutSeconds: 600, maxAiCredits: 20 },
    },
    agents: {
        reviewer: {
            name: "handler-reviewer",
            description: "Read-only reviewer of one handler file",
            infer: false,
            prompt: REVIEWER_PROMPT,
        },
    },
    run: async (ctx) => {
        // Step 1 (code, no agent): find this project's handler files and read rule 1 from team-rules.md.
        ctx.phase("List");
        const { files, rule } = await ctx.step("list-files", () => {
            const root = process.cwd();
            const layout = LAYOUTS.find((l) => existsSync(join(root, l.dir)));
            if (!layout) throw new Error("Run this from a BookStore project folder (no handler folder found)");
            const found = readdirSync(join(root, layout.dir)).filter(layout.ok).sort();
            const rules = readFileSync(resolve(root, "..", "programmatic", "team-rules.md"), "utf8");
            const rule1 = rules.split("\n").find((line) => line.startsWith("1."));
            if (!rule1) throw new Error("rule 1 not found in team-rules.md");
            return { files: found.map((f) => `${layout.dir}/${f}`), rule: rule1.trim() };
        });
        ctx.log(`Reviewing ${files.length} handler files`);

        // Step 2 (agent): one read-only reviewer per file, all in parallel (the limit keeps 4 running at once).
        ctx.phase("Review");
        const replies = await ctx.parallel(
            files.map((file) => () =>
                ctx.agent(
                    `Team rule: ${rule}\n\nRead only the file ${file} and decide if it follows the rule.`,
                    { agent: ctx.agents.reviewer, label: `review:${file}`, schema: verdictSchema },
                ),
            ),
        );

        // Step 3 (code): check each reply; a missing or invalid reply is an error, never a pass. Save and return.
        ctx.phase("Check");
        return await ctx.step("check-and-save", () => {
            const results = files.map((file, i) => {
                const problem = checkReply(replies[i], file);
                return problem
                    ? { file, result: "error", reason: problem }
                    : { file, result: replies[i].result, reason: replies[i].reason };
            });
            const out = resolve(process.cwd(), "..", "programmatic", "out");
            mkdirSync(out, { recursive: true });
            const stamp = new Date().toISOString().replace(/[-:.]/g, "");
            writeFileSync(join(out, `handler-review-${stamp}.json`), JSON.stringify(results, null, 2) + "\n");
            return results;
        });
    },
});

await joinSession({ workflows: [handlerReview] });
