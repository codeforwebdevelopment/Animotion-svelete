
<script lang="ts"> 
  import { Presentation, Slide, Code, Action, Transition, getPresentation } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 2️⃣ Fireship Camera Zoom State
  const scale = tweened(1, { duration: 300, easing: cubicOut });
  const x = tweened(0, { duration: 300, easing: cubicOut });
  const y = tweened(0, { duration: 300, easing: cubicOut });

  function zoom(s: number, px: number, py: number) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // 5️⃣ Auto-Advance Slides (For Shorts)
  const presentation = getPresentation()
  async function autoNext() {
    await new Promise(r => setTimeout(r, 900));
    presentation.slides?.next();
  }

  let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
    [
          ["2-3", () => zoom(1.8, 0, 200)],       // 1. Lifecycle
          ["5-6", () => zoom(1.6, -20, 150)],     // 2. Forms
          ["8-9", () => zoom(1.7, 20, 100)],      // 3. HTTP
          ["11-12", () => zoom(1.5, -40, 50)],    // 4. Guard
          ["14-15", () => zoom(1.9, 0, 0)],       // 5. Binding
          ["17-18", () => zoom(1.6, 40, -50)],    // 6. Lazy Loading
          ["20-21", () => zoom(1.5, -20, -100)],  // 7. Env Config
          ["23-24", () => zoom(1.7, 0, -150)],    // 8. Interceptor
          ["26-27", () => zoom(1.8, 20, -200)],   // 9. TrackBy
          ["29-30", () => zoom(1.5, 0, -250)]     // 10. Standalone
        ]
  ];
</script>

<Presentation>
  <Slide class="bg-[#0f172a] text-white flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      ANGULAR
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">In 60 Seconds ⏱️</p>
  </Slide>

  <Slide class="bg-[#0f172a] overflow-hidden flex items-center justify-center">
    <div 
      class="transition-transform duration-300 w-full"
      style="transform: scale({$scale}) translate({$x}px, {$y}px)"
    >
      <Code
        bind:this={code}
        lang="ts"
        theme="poimandres"
        class="code-glow"
        code={`
// 1. Lifecycle Hook
ngOnInit() { this.init(); }

// 2. Reactive Forms
form = new FormGroup({ name: new FormControl('') });

// 3. HTTP API
this.http.get('/api/users').subscribe();

// 4. Route Guard
canActivate(): boolean { return this.auth.isLoggedIn; }

// 5. Two-Way Binding
// <input [(ngModel)]="username" />

// 6. Lazy Loading
loadComponent: () => import('./app.component')

// 7. Env Config
apiUrl = environment.production ? prodUrl : devUrl;

// 8. HTTP Interceptor
intercept(req: HttpRequest<any>, next: HttpHandler) { }

// 9. TrackBy
trackById(index: number, item: User) { return item.id; }

// 10. Standalone
@Component({ standalone: true, imports: [CommonModule] })
        `}
      />
    </div>

    <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();  }
      // await autoNext(); its working if you want to auto advance after each zoom, but for shorts we want to control the pace manually
    )} />
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-7xl font-bold text-[#a5f3fc]">Enterprise Grade.</h2>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text">BULLETPROOF.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-40 h-40 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-7xl text-[#0f172a]">🚀</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">For Daily Angular Tips</p>
  </Slide>
</Presentation>

<style>
  /* 4️⃣ Neon Highlight Effect (Cyberpunk Vibe) */
  .neon-text {
    text-shadow: 
      0 0 5px #22d3ee,
      0 0 10px #22d3ee,
      0 0 20px #22d3ee,
      0 0 40px #22d3ee;
  }

  .neon-box {
    box-shadow: 
      0 0 10px #22d3ee,
      0 0 30px #22d3ee,
      0 0 60px #22d3ee;
  }

  /* Target Animotion's active line highlight to add a glow */
  :global(.animotion-code-line.active) {
    background-color: rgba(34, 211, 238, 0.1) !important;
    border-left: 4px solid #22d3ee !important;
    text-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
  }

  /* Hook Intro Animation */
  .zoom-in {
    animation: blastIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    transform: scale(0) skewX(-12deg);
  }

  @keyframes blastIn {
    to { transform: scale(1) skewX(-12deg); }
  }
</style>
```
