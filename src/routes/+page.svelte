<script lang="ts">
	import { Presentation, Slide, Code, Transition, Action } from '@animotion/core'
	import { tween } from '@animotion/motion'
	import Button from '$lib/components/Button.svelte';
  	import Test from '$lib/components/Test.svelte';

	let text: HTMLParagraphElement
	let code: ReturnType<typeof Code>
	let circle = tween({ x: 0, y: 80, r: 80, fill: '#00ffff' })
	let items = $state([1, 2, 3, 4])
	let layout = $state('flex gap-4')
	let codeRefs = []
	const snippets = [
{
title: "Lifecycle Hook",
code: `
ngOnInit() {
 console.log('Component Initialized');
}
`,
highlight: "2",
desc: "Runs when component loads"
},

{
title: "Route Guard",
code: `
canActivate(): boolean {
 return this.authService.isLoggedIn();
}
`,
highlight: "2",
desc: "Protect routes"
},

{
title: "Reactive Forms",
code: `
this.form = this.fb.group({
 email: ['', [Validators.required, Validators.email]]
});
`,
highlight: "2",
desc: "Powerful form validation"
},

{
title: "HTTP API",
code: `
this.http.get('/api/users')
.subscribe(res => console.log(res));
`,
highlight: "1",
desc: "Fetch backend data"
},

{
title: "Two Way Binding",
code: `
<input [(ngModel)]="username">
`,
highlight: "1",
desc: "Sync UI + component"
},

{
title: "Lazy Loading",
code: `
{
 path:'admin',
 loadChildren:() =>
 import('./admin/admin.module')
 .then(m => m.AdminModule)
}
`,
highlight: "3",
desc: "Improve performance"
},

{
title: "Environment Config",
code: `
export const environment = {
 production:false,
 apiUrl:'https://api.dev.com'
};
`,
highlight: "3",
desc: "Manage environments"
},

{
title: "HTTP Interceptor",
code: `
intercept(req,next){
 const tokenReq = req.clone({
  setHeaders:{Authorization:'Bearer token'}
 });
 return next.handle(tokenReq);
}
`,
highlight: "3",
desc: "Attach auth tokens"
},

{
title: "TrackBy",
code: `
trackById(index,item){
 return item.id;
}
`,
highlight: "2",
desc: "Prevent DOM rerender"
},

{
title: "Standalone Components",
code: `
@Component({
 standalone:true,
 selector:'app-home',
 imports:[CommonModule]
})
`,
highlight: "2",
desc: "Modern Angular"
}
]
</script>
<Test/>
<!-- <Presentation options={{ history: true, transition: 'slide', controls: true, progress: true }}>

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

<Action
actions={[
 async () => {
  await code.selectLines`2`
 },
 async () => {
  await code.selectLines`*`
 }
]}
/>
</Slide>

{/each}

<Slide class="h-full place-content-center place-items-center">

<p class="text-7xl font-bold">Angular Cheat Sheet</p>

<p class="text-3xl mt-10 text-cyan-300">
Follow for more Angular tips 🚀
</p>

</Slide>

	<Slide class="h-full place-content-center place-items-center">
		<p class="text-4xl font-bold drop-shadow-sm">🪄 Use arrow keys to navigate</p>
	</Slide>

	<Slide class="h-full place-content-center place-items-center">
		<Transition
			do={async () => {
				text.classList.replace('text-6xl', 'text-8xl')
				await code.update``
			}}
		>
			<p bind:this={text} class="text-8xl font-bold drop-shadow-sm">🪄 Animotion</p>
		</Transition>

		<Transition
			do={async () => {
				text.classList.replace('text-8xl', 'text-6xl')
				await code.update`
					async function animate() {
						// ...
					}
				`
				await circle.to({ x: 0, fill: '#00ffff' })
			}}
			class="mt-16"
		>
			<Code
				bind:this={code}
				lang="ts"
				theme="poimandres"
				code={``}
				options={{ duration: 600, stagger: 0.3, containerStyle: false }}
			/>
		</Transition>

		<Transition
			do={async () => {
				await code.update`
					async function animate() {
						// ...
					}
				`
				await circle.to({ x: 0, fill: '#00ffff' })
			}}
			class="mt-16"
		>
			<svg width="560" height={circle.r * 2} viewBox="-80 0 560 {circle.r * 2}">
				<circle cx={circle.x} cy={circle.y} r={circle.r} fill={circle.fill} />
				<text
					x={circle.x}
					y={circle.y}
					font-size={circle.r * 0.4}
					font-family="Monaspace Neon"
					text-anchor="middle"
					dominant-baseline="middle"
				>
					{circle.x.toFixed(0)}
				</text>
			</svg>
		</Transition>

		<Action
			actions={[
				async () => {
					await code.update`
						async function animate() {
							await circle.to({ x: 400, fill: '#ffff00' })
						}
					`
					await code.selectLines`2`
					await circle.to({ x: 400, fill: '#ffff00' })
				},
				async () => {
					await code.update`
						async function animate() {
							await circle.to({ x: 400, fill: '#ffff00' })
							await circle.to({ x: 0, fill: '#00ffff' })
						}
					`
					await code.selectLines`3`
					await circle.to({ x: 0, fill: '#00ffff' })
				},
				async () => {
					await code.selectLines`*`
					await code.update`
						async function animate() {
							await circle.to({ x: 400, fill: '#ffff00' })
							await circle.to({ x: 0, fill: '#00ffff' })
						}
					`
					await circle.to({ x: 0, fill: '#00ffff' })
				}
			]}
		/>
	</Slide>

	<Slide class="h-full place-content-center place-items-center">
		<Transition>
			<p class="text-6xl font-bold drop-shadow-sm">🪄 Layout Animations</p>
		</Transition>

		<Transition
			do={() => {
				items = [1, 2, 3, 4]
				layout = 'flex gap-4'
			}}
			class="mt-16"
		>
			<div class={layout}>
				{#each items as item, i (item)}
					<Transition
						class="grid h-[180px] w-[180px] place-content-center rounded-2xl border-t-2 border-white bg-gray-200 text-6xl font-semibold text-black shadow-2xl"
						entry="rotate"
						duration={2}
						delay={i * 0.1}
						visible
					>
						{item}
					</Transition>
				{/each}
			</div>
		</Transition>

		<Transition
			transitions={[
				() => {
					layout = 'grid grid-cols-2 grid-rows-2 gap-4'
					items = [4, 3, 2, 1]
				},
				() => {
					layout = 'grid grid-cols-2 grid-rows-2 gap-4'
					items = [2, 1, 4, 3]
				},
				() => {
					layout = 'grid grid-cols-2 grid-rows-2 gap-4'
					items = [4, 3, 2, 1]
				},
				() => {
					layout = 'grid grid-cols-2 grid-rows-2 gap-4'
					items = [1, 2, 3, 4]
				},
				() => (layout = 'flex gap-4')
			]}
		/>
	</Slide>

	<Slide class="h-full place-content-center place-items-center">
		<p class="mt-8 text-6xl font-bold">🪄 Animotion</p>
		<p class="mt-16 text-3xl">
			Learn more by reading the
			<a class="underline" href="https://animotion.pages.dev/docs" target="_blank">
				Animotion docs
			</a>.
		</p>
	</Slide>
</Presentation> -->
