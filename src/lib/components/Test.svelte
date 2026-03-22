<script lang="ts">
import { Presentation, Slide, Code, Transition, Action } from '@animotion/core'
	import { snippets } from '$lib/mockdata/snippet'

let codeRefs = []


</script>

<Presentation
options={{
history:true,
transition:'slide',
controls:false,
progress:false
}}
>

<!-- HOOK SLIDE -->

<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="scale" duration={0.6}>
<p class="text-7xl font-bold text-cyan-400">
10 Angular Snippets
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-3xl mt-6 text-white">
Every Developer Should Know
</p>
</Transition>

</Slide>


<!-- SNIPPET SLIDES -->

{#each snippets as snippet, i}

<Slide class="h-full flex flex-col items-center justify-center">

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
duration:700,
stagger:0.3,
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

<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="scale">
<p class="text-6xl font-bold text-cyan-400">
Angular Tips 🚀
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-3xl mt-6">
Follow for more dev content
</p>
</Transition>

</Slide>

</Presentation>