<script lang="ts">
	import { Presentation, Slide, Code, Transition, Action } from '@animotion/core'
	import { channels, footer, header, snippets } from '$lib/mockdata/snippet'

	let codeRefs = []
</script>

<Presentation
	options={{
		history: true,
		transition: 'slide',
		controls: false,
		progress: false
	}}
>
	<!-- HOOK SLIDE -->

	<Slide class="flex h-full flex-col items-center justify-center">
		<Transition entry="scale" duration={0.6}>
			<p class="text-7xl font-bold text-cyan-400">
				{header.title}
			</p>
		</Transition>

		<Transition entry="fade" delay={0.3}>
			<p class="mt-6 text-3xl text-white">
				{header.desc}
			</p>
		</Transition>
	</Slide>

	<!-- SNIPPET SLIDES -->

	{#each snippets as snippet, i}
		<Slide class="flex h-full flex-col items-center justify-center">
			<div class="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
				<img src="/ang1.png" alt="watermark" class="w-1/2 opacity-10 grayscale" />
			</div>

			<Transition entry="fade" duration={0.4}>
				<p class="text-5xl font-bold text-cyan-300">
					{i + 1}. {snippet.title}
				</p>
			</Transition>

			<Transition entry="slide-up" delay={0.2} class="w-full">
				<div style="width: 500px; overflow-x: scroll;">
					<Code
						bind:this={codeRefs[i]}
						lang="ts"
						theme="poimandres"
						code={snippet.code}
						options={{
							duration: 700,
							stagger: 0.3
						}}
					/>
				</div>
			</Transition>

			<Transition entry="fade" delay={0.6} class="mt-6">
				<p class="text-2xl text-cyan-200">
					{snippet.desc}
				</p>
			</Transition>

			<Action
				actions={[
					async () => {
						await codeRefs[i].selectLines`${snippet.highlight}`
					},
					async () => {
						await codeRefs[i].selectLines`*`
					}
				]}
			/>
		</Slide>
	{/each}

	<!-- CTA SLIDE -->

	<Slide class="flex h-full flex-col items-center justify-center">
		<Transition entry="scale">
			<p class="text-6xl font-bold text-cyan-400">
				{footer.title}
			</p>
		</Transition>

		<Transition entry="fade" delay={0.3}>
			<p class="mt-6 text-3xl">
				{footer.text}
			</p>
		</Transition>

		<Transition entry="fade" delay={0.6}>
			<div class="mt-10 gap-8">
				<a href={channels.github} target="_blank" class="text-xl text-cyan-300 hover:text-cyan-100"
					>{channels.github}</a
				>
				<a href={channels.bluesky} target="_blank" class="text-xl text-cyan-300 hover:text-cyan-100"
					>{channels.bluesky}</a
				>
				<a
					href={channels.instagram}
					target="_blank"
					class="text-xl text-cyan-300 hover:text-cyan-100">{channels.instagram}</a
				>
				<a
					href={channels.facebook}
					target="_blank"
					class="text-xl text-cyan-300 hover:text-cyan-100">{channels.facebook}</a
				>
			</div>
		</Transition>
	</Slide>
</Presentation>
