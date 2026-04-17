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
          ["2-4", () => zoom(1.7, 0, 280)],      // 1. Creation
          ["6-7", () => zoom(1.9, 0, 180)],      // 2. Map
          ["9-10", () => zoom(1.8, -20, 100)],   // 3. Filter
          ["12-13", () => zoom(1.8, 20, 20)],    // 4. Tap
          ["15-16", () => zoom(1.7, -40, -60)],  // 5. TakeUntil
          ["18-19", () => zoom(1.9, 0, -140)],   // 6. Debounce
          ["21-22", () => zoom(1.6, 40, -220)],  // 7. SwitchMap
          ["24-25", () => zoom(1.8, -20, -300)], // 8. CatchError
          ["27-28", () => zoom(1.7, 0, -380)],   // 9. CombineLatest
          ["30-31", () => zoom(1.6, 20, -460)]   // 10. ShareReplay
        ]
  ];
</script>

<Presentation>
  <Slide class="bg-[#0f172a] text-white flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      RxJS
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
// 1. Creation
const data$ = of(1, 2, 3);
const promise$ = from(fetch('/api'));

// 2. Transformation
data$.pipe(map(n => n * 2));

// 3. Filtering
data$.pipe(filter(n => n > 10));

// 4. Side Effects (Debugging)
data$.pipe(tap(console.log));

// 5. Memory Management
data$.pipe(takeUntil(this.destroy$));

// 6. Rate Limiting
searchInput$.pipe(debounceTime(300));

// 7. Async Cancellation
id$.pipe(switchMap(id => http.get('/user/' + id)));

// 8. Resilience
data$.pipe(catchError(err => of(fallback)));

// 9. Complex State
combineLatest([user$, theme$]).pipe(...)

// 10. Caching
const cached$ = http.get('/config').pipe(shareReplay(1));
        `}
      />
       <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();}
    )} />
    </div>

 
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-7xl font-bold text-[#a5f3fc]">Declarative.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Powerful.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4">LEAK-FREE.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-40 h-40 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-7xl text-[#0f172a]">🧠</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">Code Like a Senior</p>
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