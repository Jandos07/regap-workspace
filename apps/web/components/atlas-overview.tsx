"use client";

import {
	ArrowRight,
	Bookmark,
	BookOpen,
	FlaskConical,
	Network,
	Plus,
	Search,
	Share2,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Gap, Paper } from "@/lib/demo-data";
import type { Experiment } from "@/lib/research-data";
import { ResearchGraph } from "./research-graph";

type Props = {
	papers: Paper[];
	gaps: Gap[];
	experiments: Experiment[];
	savedGapIds: string[];
	selectedId: string | null;
	onSelectPaper: (id: string) => void;
	onSelectGap: (id: string) => void;
	onSelectExperiment: (id: string) => void;
	onAddPaper: () => void;
	onViewGaps: () => void;
	onViewLibrary: () => void;
	onFindPapers: () => void;
	guide?: ReactNode;
	showingSamples: boolean;
};

export function AtlasOverview({
	papers,
	gaps,
	experiments,
	savedGapIds,
	selectedId,
	onSelectPaper,
	onSelectGap,
	onSelectExperiment,
	onAddPaper,
	onViewGaps,
	onViewLibrary,
	onFindPapers,
	guide,
	showingSamples,
}: Props) {
	const sourceIds = new Set(gaps.flatMap((gap) => gap.sourceIds));
	const supported = papers.filter((paper) => sourceIds.has(paper.id)).length;
	const connected = gaps.reduce((sum, gap) => sum + gap.sourceIds.length, 0);
	const coverage =
		papers.length === 0 ? 0 : Math.round((supported / papers.length) * 100);
	const active = experiments.filter((e) => e.status === "in-progress").length;
	const completed = experiments.filter((e) => e.status === "complete").length;
	const planned = experiments.filter((e) => e.status === "planned").length;
	const total = experiments.length;
	const isEmpty =
		papers.length === 0 && gaps.length === 0 && experiments.length === 0;

	return (
		<div className="atlas-overview">
			{guide}
			<section className="atlas-workspace">
				<header className="atlas-workspace-heading">
					<div>
						<p className="atlas-kicker">
							<Network size={13} /> Evidence map
						</p>
						<h2>How your sources connect</h2>
						<p>
							Papers, candidate gaps and experiments, joined by the evidence
							links you recorded. Select a node to inspect its sources.
						</p>
					</div>
					<div className="atlas-workspace-stats">
						<div>
							<BookOpen size={17} />
							<strong>{papers.length}</strong>
							<span>Papers</span>
						</div>
						<div>
							<Share2 size={17} />
							<strong>{gaps.length}</strong>
							<span>Gaps</span>
						</div>
						<div>
							<FlaskConical size={17} />
							<strong>{experiments.length}</strong>
							<span>Experiments</span>
						</div>
					</div>
				</header>

				{isEmpty ? (
					<div className="atlas-empty-map">
						<Network size={22} aria-hidden="true" />
						<strong>The map is empty until you import a source</strong>
						<p>
							Nothing here is generated. Import a real paper and each link you
							record will appear as an edge on this map.
						</p>
						<button type="button" onClick={onFindPapers}>
							<Search size={15} /> Find papers
						</button>
					</div>
				) : (
					<ResearchGraph
						papers={papers}
						gaps={gaps}
						experiments={experiments}
						selectedId={selectedId}
						onSelectPaper={onSelectPaper}
						onSelectGap={onSelectGap}
						onSelectExperiment={onSelectExperiment}
					/>
				)}
				<footer className="atlas-context-bar">
					<span>
						<i />{" "}
						{showingSamples
							? "Illustrative samples are shown and labeled. "
							: ""}
						Edges are recorded evidence links, not proof of novelty.
					</span>
					<button type="button" onClick={onViewLibrary}>
						Browse library <ArrowRight size={14} />
					</button>
				</footer>
			</section>

			<div className="atlas-insight-cards">
				<section className="atlas-insight-card">
					<div className="atlas-insight-title">
						<span>Evidence</span>
						<BookOpen size={16} />
					</div>
					<h3>Source coverage</h3>
					<div className="atlas-coverage-number">
						<strong>{coverage}%</strong>
						<span>
							{supported} of {papers.length} papers linked
						</span>
					</div>
					<div className="atlas-coverage-track">
						<span style={{ width: `${String(coverage)}%` }} />
					</div>
					<p>{connected} recorded paper–gap connections</p>
				</section>

				<section className="atlas-insight-card">
					<div className="atlas-insight-title">
						<span>Research questions</span>
						<Share2 size={16} />
					</div>
					<h3>Evidence depth</h3>
					<div className="atlas-gap-heatmap">
						{gaps.slice(0, 28).map((gap) => (
							<button
								type="button"
								key={gap.id}
								className={`atlas-heatmap-cell atlas-depth-${Math.min(4, gap.sourceIds.length)}`}
								title={`${gap.title} — ${gap.sourceIds.length} linked papers`}
								aria-label={`Inspect gap: ${gap.title}`}
								onClick={() => onSelectGap(gap.id)}
							/>
						))}
						{gaps.length === 0 && (
							<span className="atlas-no-data">No gap candidates yet</span>
						)}
					</div>
					<p>
						{savedGapIds.length} shortlisted of {gaps.length} candidates
					</p>
				</section>

				<section className="atlas-insight-card">
					<div className="atlas-insight-title">
						<span>Validation</span>
						<FlaskConical size={16} />
					</div>
					<h3>Experiment pipeline</h3>
					<div className="atlas-pipeline-numbers">
						<div>
							<strong>{planned}</strong>
							<span>Planned</span>
						</div>
						<div>
							<strong>{active}</strong>
							<span>Running</span>
						</div>
						<div>
							<strong>{completed}</strong>
							<span>Complete</span>
						</div>
					</div>
					<div className="atlas-pipeline-track">
						{total > 0 && (
							<span
								className="atlas-pipeline-planned"
								style={{ width: `${String((planned / total) * 100)}%` }}
							/>
						)}
						{total > 0 && (
							<span
								className="atlas-pipeline-active"
								style={{ width: `${String((active / total) * 100)}%` }}
							/>
						)}
						{total > 0 && (
							<span
								className="atlas-pipeline-done"
								style={{ width: `${String((completed / total) * 100)}%` }}
							/>
						)}
					</div>
					<p>
						{total === 0
							? "Ready for your first testable hypothesis"
							: `${total} experiment plans saved locally`}
					</p>
				</section>
			</div>

			<div className="atlas-quick-links">
				<div>
					<strong>Every claim needs a source.</strong>
					<span>
						Collect sources, quote their limitations, then test your
						assumptions.
					</span>
				</div>
				<div className="atlas-quick-actions">
					<button type="button" onClick={onAddPaper}>
						<Plus size={16} /> Add paper manually
					</button>
					<button type="button" onClick={onViewGaps}>
						<Bookmark size={16} /> Candidate gaps
					</button>
				</div>
			</div>
		</div>
	);
}
