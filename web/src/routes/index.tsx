import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [{ title: "Examen, coming soon" }],
		links: [
			{ rel: "preconnect", href: "https://fonts.googleapis.com" },
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap",
			},
		],
	}),
	component: ComingSoon,
});

function ComingSoon() {
	return (
		<div class="flex min-h-screen flex-col bg-[#11131A] font-[Geist,system-ui,sans-serif] text-white">
			<main class="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center gap-7 px-8 text-center">
				<h1 class="m-0 text-[clamp(44px,6.6vw,88px)] leading-[1.07] font-semibold tracking-[-0.045em]">
					Coming soon.
				</h1>
				<p class="m-0 max-w-[600px] text-[19px] leading-[1.6] text-pretty text-[#A9ACB4]">
					An open-source auto-marker for education platforms. 
				</p>
			</main>

			<footer class="mx-auto w-full max-w-[1200px] px-8 py-6 text-sm text-[#5F626B]">
				© {new Date().getFullYear()} Examen
			</footer>
		</div>
	);
}

