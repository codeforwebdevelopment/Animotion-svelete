export	const snippets = [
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

