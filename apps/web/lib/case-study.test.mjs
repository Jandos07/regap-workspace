import assert from "node:assert/strict";
import test from "node:test";
import { caseStudy, workflowSteps } from "./case-study.ts";

const empty = {
	papers: 0,
	passages: 0,
	checkedPassages: 0,
	gaps: 0,
	experiments: 0,
	results: 0,
};

test("an empty workspace has no completed workflow steps", () => {
	const steps = workflowSteps(empty);
	assert.deepEqual(
		steps.map((step) => step.id),
		["papers", "evidence", "gap", "experiment"],
	);
	assert.equal(
		steps.some((step) => step.done),
		false,
	);
	assert.equal(steps[0].status, "0 papers");
});

test("evidence counts only once a passage has been source-checked", () => {
	const unchecked = workflowSteps({ ...empty, papers: 2, passages: 3 });
	assert.equal(unchecked[1].done, false);
	assert.equal(unchecked[1].status, "0/3 passages checked");
	const checked = workflowSteps({
		...empty,
		papers: 2,
		passages: 3,
		checkedPassages: 1,
	});
	assert.equal(checked[1].done, true);
});

test("the experiment step needs a recorded result, not only a plan", () => {
	assert.equal(workflowSteps({ ...empty, experiments: 1 })[3].done, false);
	const done = workflowSteps({ ...empty, experiments: 1, results: 1 });
	assert.equal(done[3].done, true);
	assert.equal(done[3].status, "1 plan · 1 result");
});

test("the case study is guidance only and defines no records", () => {
	assert.equal(caseStudy.readings.length, 2);
	assert.equal("papers" in caseStudy, false);
	assert.equal("gaps" in caseStudy, false);
});
