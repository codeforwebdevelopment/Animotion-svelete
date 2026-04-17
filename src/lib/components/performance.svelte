<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 2️⃣ Fireship Camera Zoom State
  const scale = tweened(1, { duration: 400, easing: cubicOut });
  const x = tweened(0, { duration: 400, easing: cubicOut });
  const y = tweened(0, { duration: 400, easing: cubicOut });

  function zoom(s, px, py) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // 5️⃣ Auto-Advance Slides (Adjusted for 60s pacing ~ 4s per step)
  async function autoNext(next) {
    await new Promise(r => setTimeout(r, 4000));
    next();
  }

  let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
   [
          ["2-3", () => zoom(1.8, 0, 300)],      // 1. Track
          ["5-6", () => zoom(1.6, -20, 200)],    // 2. OnPush
          ["8-9", () => zoom(1.8, 20, 100)],     // 3. Defer
          ["11-12", () => zoom(1.9, -40, 20)],   // 4. Image
          ["14-15", () => zoom(1.7, 0, -60)],    // 5. takeUntilDestroyed
          ["17-18", () => zoom(1.8, 40, -140)],  // 6. Pipes
          ["20-21", () => zoom(1.6, -20, -220)], // 7. Outside Zone
          ["23-24", () => zoom(1.7, 20, -300)],  // 8. Esbuild
          ["26-27", () => zoom(1.8, 0, -380)],   // 9. Signals
          ["29-32", () => zoom(1.5, -20, -460)]  // 10. Zoneless
        ]
  ];
</script>

<Presentation>
  <Slide class="bg-[#0f172a] text-white flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text uppercase">
      SPEED UP
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">Angular in 60 Seconds ⚡</p>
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
        class="code-glow text-lg"
        code={`
// 1. Array Optimization
@for (user of users; track user.id) { }

// 2. Change Detection
@Component({ changeDetection: ChangeDetectionStrategy.OnPush })

// 3. Lazy Loading UI
@defer (on viewport) { <heavy-chart /> }

// 4. Core Web Vitals
<img ngSrc="hero.jpg" priority />

// 5. Prevent Memory Leaks
data$.pipe(takeUntilDestroyed()).subscribe();

// 6. Memoization
<p>{{ heavyMath | purePipe }}</p>

// 7. Bypass Zones
this.ngZone.runOutsideAngular(() => crunchData());

// 8. Build Perf (angular.json)
"builder": "@angular-devkit/build-angular:application"

// 9. Pinpoint Reactivity
const count = signal(0); // No tree traversal

// 10. The Final Boss (Zoneless)
bootstrapApplication(App, {
  providers: [provideExperimentalZonelessChangeDetection()]
});
        `}
      />
      <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();  }
    )} />
    </div>

    
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-7xl font-bold text-[#a5f3fc]">Blazing Fast.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Core Web Vitals.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4 tracking-widest">UNSTOPPABLE.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-40 h-40 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-7xl text-[#0f172a]">🔥</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">For More Dev Secrets</p>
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
