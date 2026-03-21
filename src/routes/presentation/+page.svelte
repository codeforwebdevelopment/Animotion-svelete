<script lang="ts">
	import { Presentation, Slide, Code, Transition, Action } from '@animotion/core'
	import { tween } from '@animotion/motion'
const snippets = [
{
title: "Lifecycle Hook",
code: `
ngOnInit() {
 console.log('Component Initialized');
}
`,
desc: "Runs when component loads"
},

{
title: "Route Guard",
code: `
canActivate(): boolean {
 return this.authService.isLoggedIn();
}
`,
desc: "Protect routes like dashboard"
},

{
title: "Reactive Form Validation",
code: `
this.form = this.fb.group({
 email: ['', [Validators.required, Validators.email]]
});
`,
desc: "Powerful validation"
},

{
title: "HTTP API Call",
code: `
this.http.get('/api/users')
.subscribe(res => console.log(res));
`,
desc: "Fetch data from backend"
},

{
title: "Two Way Binding",
code: `
<input [(ngModel)]="username">
`,
desc: "Sync UI and component"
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
desc: "Improves performance"
},

{
title: "Environment Config",
code: `
export const environment = {
 production:false,
 apiUrl:'https://api.dev.com'
};
`,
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
desc: "Attach auth token"
},

{
title: "TrackBy Performance",
code: `
trackById(index,item){
 return item.id;
}
`,
desc: "Prevent DOM re-render"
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
desc: "Modern Angular architecture"
}
]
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