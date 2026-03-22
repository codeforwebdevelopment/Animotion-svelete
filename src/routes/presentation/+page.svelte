<script lang="ts">
	import { Presentation, Slide, Code, Transition, Action } from '@animotion/core'
	import { snippets } from '$lib/mockdata/snippet'


</script>
<Presentation options={{ history: true, transition: 'slide', controls: true, progress: true }}>

{#each snippets as snippet}

<Slide class="h-full place-content-center place-items-center">

<Transition>
<p class="text-6xl font-bold">{snippet.title}</p>
</Transition>

<Transition class="mt-12">
<Code
 lang="ts"
 theme="poimandres"
 code={snippet.code}
 options={{ duration: 700, stagger: 0.3 }}
/>
</Transition>

<Transition class="mt-8">
<p class="text-3xl text-cyan-300">
{snippet.desc}
</p>
</Transition>

</Slide>

{/each}

<Slide class="h-full place-content-center place-items-center">

<p class="text-7xl font-bold">Angular Cheat Sheet</p>

<p class="text-3xl mt-10 text-cyan-300">
Follow for more Angular tips 🚀
</p>

</Slide>
</Presentation>