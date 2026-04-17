export	const snippets = [
{
title: "Lifecycle Hook",
code: `
ngOnInit() {
 console.log('Component Initialized');
}
 ngOnInit() → runs after component loads

ngOnChanges() → when input changes

ngOnDestroy() → cleanup subscriptions
`,
highlight: "2",
desc: "Runs when component loads. Angular components have a lifecycle just like React."
},

{
title: "Route Guard",
code: `
canActivate(): boolean {
 return this.authService.isLoggedIn();
}
`,
highlight: "2",
desc: "Protect routes Use guards to protect dashboards admin panels premium pages"
},

{
title: "Reactive Forms",
code: `
this.form = this.fb.group({
 email: ['', [Validators.required, Validators.email]]
});
`,
highlight: "2",
desc: "Powerful form validation. Benefits scalable testable dynamic forms"
},

{
title: "HTTP API",
code: `
this.http.get('/api/users')
.subscribe(res => console.log(res));
`,
highlight: "1",
desc: "Fetch backend data, REST APIs, GraphQL endpoints, backend communication"
},

{
title: "Two Way Binding",
code: `
<input [(ngModel)]="username">
`,
highlight: "1",
desc: "Sync UI + component. Updates data UI → Component, Component → UI"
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
desc: "Improve performance. Learning Benefits: faster load time smaller bundle better performance"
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
desc: "Manage environments. Angular supports multiple configs: dev staging production "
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
desc: "Attach auth tokens. Useful for: auth tokens, logging, error handling"
},

{
title: "TrackBy",
code: `
trackById(index,item){
 return item.id;
}
`,
highlight: "2",
desc: "Prevent DOM rerender. Using trackBy in *ngFor: reduces DOM re-rendering, improves performance, especially for large lists"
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
desc: "Modern Angular. Benefits: no NgModule needed, cleaner architecture, faster development "
}
]

export const footer = {
text: "Follow for more Angular tips 🚀",
title: "Angular Cheat Sheet"
}

export const header = {
    title: "10 Angular Snippets Every Developer Should Know",
    desc: "Boost your Angular development with these essential code snippets! "
}

export const channels ={
    twitter: "https://twitter.com/yourhandle",
    github: "https://github.com/@angulardevelopment",
    bluesky: "https://bsky.app/profile/neweraofcoding.bsky.social",
    instagram: "https://www.instagram.com/angular_development",
    facebook: "https://www.facebook.com/learnangular2plus"
}