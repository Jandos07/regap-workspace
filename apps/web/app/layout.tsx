import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./workspace.css";
import "./observatory.css";
import "./atlas.css";
import "./research.css";
import "./traceability.css";
import "./experiments.css";
import "./academic.css";

const geistSans = localFont({
	src: "./fonts/GeistVF.woff",
	variable: "--font-geist-sans",
	display: "swap",
});
const geistMono = localFont({
	src: "./fonts/GeistMonoVF.woff",
	variable: "--font-geist-mono",
	display: "swap",
});
const sourceSerif = localFont({
	src: [
		{
			path: "./fonts/SourceSerif4-opsz.woff2",
			style: "normal",
			weight: "200 900",
		},
		{
			path: "./fonts/SourceSerif4-opsz-italic.woff2",
			style: "italic",
			weight: "200 900",
		},
	],
	variable: "--font-source-serif",
	display: "swap",
});

/**
 * The public URL is read from the environment so the app can move to its own
 * domain without code changes. On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set
 * automatically; NEXT_PUBLIC_SITE_URL overrides it for a custom domain.
 */
function siteUrl(): URL | undefined {
	const configured =
		process.env.NEXT_PUBLIC_SITE_URL ??
		(process.env.VERCEL_PROJECT_PRODUCTION_URL
			? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
			: undefined);
	if (!configured) return undefined;
	try {
		return new URL(configured);
	} catch {
		return undefined;
	}
}

const description =
	"An evidence-first research workspace: trace papers to quoted evidence, evidence to research gaps, and gaps to reproducible experiments.";

export const metadata: Metadata = {
	metadataBase: siteUrl(),
	title: {
		default: "Re:Gap — Evidence-to-experiment research workspace",
		template: "%s · Re:Gap",
	},
	description,
	applicationName: "Re:Gap",
	openGraph: {
		title: "Re:Gap",
		description,
		type: "website",
		siteName: "Re:Gap",
	},
	twitter: { card: "summary", title: "Re:Gap", description },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f7f5ef" },
		{ media: "(prefers-color-scheme: dark)", color: "#111520" },
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable}`}
			>
				{children}
			</body>
		</html>
	);
}
