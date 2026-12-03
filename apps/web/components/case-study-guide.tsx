"use client";

import {
	ArrowRight,
	BookOpen,
	Check,
	FlaskConical,
	Quote,
	Search,
	Share2,
} from "lucide-react";
import {
	type CaseStudy,
	type WorkflowProgress,
	type WorkflowStep,
	workflowSteps,
} from "@/lib/case-study";

type Props = {
	study: CaseStudy;
	progress: WorkflowProgress;
	onFindPaper: (query: string) => void;
	onStep: (step: WorkflowStep["id"]) => void;
};

const stepIcons = {
	papers: BookOpen,
	evidence: Quote,
	gap: Share2,
	experiment: FlaskConical,
} as const;

const stepActions: Record<WorkflowStep["id"], string> = {
	papers: "Find papers",
	evidence: "Open library",
	gap: "New gap",
	experiment: "Experiments",
};

export function CaseStudyGuide({
	study,
	progress,
	onFindPaper,
	onStep,
}: Props) {
	const steps = workflowSteps(progress);
	const completed = steps.filter((step) => step.done).length;
	const next = steps.find((step) => !step.done);

	return (
		<section className="case-study" aria-labelledby="case-study-title">
			<div className="case-study-brief">
				<p className="case-study-label">{study.label}</p>
				<h2 id="case-study-title">{study.topic}</h2>
				<blockquote className="case-study-question">
					<span>Research question</span>
					{study.question}
				</blockquote>
				<dl className="case-study-scope">
					{study.scope.map((item) => (
						<div key={item.label}>
							<dt>{item.label}</dt>
							<dd>{item.value}</dd>
						</div>
					))}
				</dl>
				<div className="case-study-readings">
					<p>Core literature</p>
					<ol>
						{study.readings.map((reading) => (
							<li key={reading.title}>
								<div>
									<cite>{reading.title}</cite>
									<span>
										{reading.year} · {reading.note}
									</span>
								</div>
								<button
									type="button"
									onClick={() => onFindPaper(reading.title)}
									aria-label={`Search for “${reading.title}”`}
								>
									<Search size={14} /> Find
								</button>
							</li>
						))}
					</ol>
				</div>
			</div>

			<div className="case-study-workflow">
				<div className="case-study-progress">
					<span>Workflow</span>
					<strong>
						{completed}
						<small> / {steps.length} steps</small>
					</strong>
					<div
						className="case-study-meter"
						role="progressbar"
						aria-label="Workflow progress"
						aria-valuemin={0}
						aria-valuemax={steps.length}
						aria-valuenow={completed}
					>
						<span style={{ width: `${(completed / steps.length) * 100}%` }} />
					</div>
				</div>
				<ol className="case-study-steps">
					{steps.map((step, index) => {
						const Icon = stepIcons[step.id];
						const isNext = next?.id === step.id;
						return (
							<li
								key={step.id}
								className={`case-study-step ${step.done ? "is-done" : ""} ${isNext ? "is-next" : ""}`}
							>
								<span className="case-study-step-index" aria-hidden="true">
									{step.done ? <Check size={14} /> : index + 1}
								</span>
								<div className="case-study-step-body">
									<strong>
										<Icon size={15} aria-hidden="true" /> {step.title}
									</strong>
									<span>{step.detail}</span>
									<small>{step.status}</small>
								</div>
								<button
									type="button"
									className={isNext ? "is-primary" : undefined}
									onClick={() => onStep(step.id)}
								>
									{stepActions[step.id]} <ArrowRight size={13} />
								</button>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
