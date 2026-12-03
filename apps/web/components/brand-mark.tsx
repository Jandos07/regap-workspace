/**
 * Re:Gap mark: an open folio whose read half (left) meets the unread half
 * (right) at a gold seam, with the gap itself marked by a single point.
 * Drawn as SVG so it stays crisp and follows the theme tokens.
 */
export function BrandMark({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			viewBox="0 0 40 40"
			aria-hidden="true"
			focusable="false"
		>
			<rect
				x="4"
				y="8"
				width="16"
				height="24"
				rx="2.5"
				fill="var(--brand-page, #8a99ad)"
				stroke="var(--brand-ink, #213250)"
				strokeWidth="1.4"
			/>
			<path
				d="M20 8h11.5L36 12.5V29.5a2.5 2.5 0 0 1-2.5 2.5H20Z"
				fill="var(--brand-ink, #213250)"
			/>
			<path
				d="M31.5 8v3.2a1.3 1.3 0 0 0 1.3 1.3H36"
				fill="none"
				stroke="var(--brand-gold, #c2ae77)"
				strokeWidth="1.2"
			/>
			<path
				d="M7.5 13h8M7.5 16h7M7.5 19.5h7.5M7.5 26.5h8"
				stroke="var(--brand-ink, #213250)"
				strokeOpacity="0.55"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
			<line
				x1="20"
				y1="8"
				x2="20"
				y2="32"
				stroke="var(--brand-gold, #c2ae77)"
				strokeWidth="1.2"
			/>
			<circle cx="20" cy="20" r="3.4" fill="var(--brand-signal, #2fd3b1)" />
		</svg>
	);
}
