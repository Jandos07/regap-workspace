/**
 * The capstone case study this workspace is configured for. This is guidance
 * only: it never creates records. Papers are imported from OpenAlex/Crossref
 * by the researcher, so every stored record comes from a real source.
 */
export type CaseStudyReading = {
	title: string;
	year: number;
	note: string;
};

export type CaseStudy = {
	label: string;
	topic: string;
	question: string;
	scope: { label: string; value: string }[];
	readings: CaseStudyReading[];
};

export const caseStudy: CaseStudy = {
	label: "Capstone case study",
	topic: "Adversarial robustness of explainable image classifiers",
	question:
		"Can small, imperceptible pixel perturbations fool an image classifier while leaving its Grad-CAM explanation heatmap looking plausible?",
	scope: [
		{ label: "Dataset", value: "CIFAR-10 (test subset)" },
		{ label: "Classifier", value: "ResNet-18" },
		{ label: "Explanation", value: "Grad-CAM" },
		{ label: "Perturbation", value: "FGSM" },
	],
	readings: [
		{
			title:
				"Hardening Interpretable Deep Learning Systems: Investigating Adversarial Threats and Defenses",
			year: 2024,
			note: "Attacks that mislead both the prediction and its interpretation",
		},
		{
			title:
				"Explainable Artificial Intelligence (XAI): What we know and what is left to attain Trustworthy Artificial Intelligence",
			year: 2023,
			note: "Survey framing open problems in explanation robustness",
		},
	],
};

export type WorkflowProgress = {
	papers: number;
	passages: number;
	checkedPassages: number;
	gaps: number;
	experiments: number;
	results: number;
};

export type WorkflowStep = {
	id: "papers" | "evidence" | "gap" | "experiment";
	title: string;
	detail: string;
	done: boolean;
	status: string;
};

/** Derives the four workflow steps from the researcher's own records. */
export function workflowSteps(progress: WorkflowProgress): WorkflowStep[] {
	const plural = (count: number, word: string) =>
		`${count} ${word}${count === 1 ? "" : "s"}`;
	return [
		{
			id: "papers",
			title: "Import the core papers",
			detail: "Search OpenAlex or Crossref and import real metadata.",
			done: progress.papers >= 1,
			status: plural(progress.papers, "paper"),
		},
		{
			id: "evidence",
			title: "Quote the evidence",
			detail: "Save exact passages with page numbers and check them.",
			done: progress.checkedPassages >= 1,
			status: `${progress.checkedPassages}/${plural(progress.passages, "passage")} checked`,
		},
		{
			id: "gap",
			title: "Define the gap",
			detail: "State the open question and cite its passages.",
			done: progress.gaps >= 1,
			status: plural(progress.gaps, "candidate"),
		},
		{
			id: "experiment",
			title: "Test it and log results",
			detail: "Plan the experiment, then record original vs. perturbed runs.",
			done: progress.results >= 1,
			status: `${plural(progress.experiments, "plan")} · ${plural(progress.results, "result")}`,
		},
	];
}
