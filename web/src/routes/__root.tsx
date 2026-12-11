import {
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/solid-router";

import { TanStackRouterDevtools } from "@tanstack/solid-router-devtools";
import { Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";

import styleCss from "../styles.css?url";

export const Route = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Examen" },
		],
		links: [
		  { rel: "stylesheet", href: styleCss },
		  { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
		  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
		  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
		  { rel: "manifest", href: "/site.webmanifest" },
	],
	}),
	shellComponent: RootComponent,
});

function RootComponent() {
	return (
		<html lang="en">
			<head>
				<HydrationScript />
				<HeadContent />
			</head>
			<body>
				<Suspense>
					<Outlet />
					<TanStackRouterDevtools />
				</Suspense>
				<Scripts />
			</body>
		</html>
	);
}
