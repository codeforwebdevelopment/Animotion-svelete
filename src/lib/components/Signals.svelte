
<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // Fireship Camera Zoom State
  const scale = tweened(1, { duration: 400, easing: cubicOut });
  const x = tweened(0, { duration: 400, easing: cubicOut });
  const y = tweened(0, { duration: 400, easing: cubicOut });

  function zoom(s, px, py) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // Auto-Advance Engine (Adjusted for script timing)
  async function autoNext(next, delay = 4000) {
    await new Promise(r => setTimeout(r, delay));
    next();
  }

  let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
   [
          ["2-4", () => zoom(1.8, 0, 200)],       // 1. Setup
          ["6-10", () => zoom(1.6, -20, 100)],    // 2. The Trap
          ["12-15", () => zoom(1.7, 20, 0)],      // 3. RxJS Way
          ["17-18", () => zoom(1.9, 0, -100)],    // 4. The Fix import
          ["20-26", () => zoom(1.5, -20, -200)]   // 5. Perfect Execution
        ]
  ];
</script>

<Presentation class="bg-[#0f172a] text-[#ffffff]">
  
  <Slide class="flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      THE MISSING
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">Signal Trick 🤫</p>
  </Slide>

  <Slide class="overflow-hidden flex items-center justify-center">
    <div 
      class="transition-transform duration-300 w-full"
      style="transform: scale({$scale}) translate({$x}px, {$y}px)"
    >
      <Code
      bind:this={code}
        lang="ts"
        theme="poimandres"
        class="code-glow text-xl"
        code={`
// 1. The Setup
action = signal('click');
theme = signal('dark');

// 2. The Trap (Accidental Trigger)
effect(() => {
  // Runs if action OR theme changes! ❌
  saveData(this.action(), this.theme()); 
});

// 3. The RxJS Way (Old)
action$.pipe(
  withLatestFrom(theme$)
).subscribe(...)

// 4. The Signal Fix (Untracked)
import { untracked } from '@angular/core';

// 5. The Perfect Execution
effect(() => {
  const currentAction = this.action(); // Tracked ✅
  const currentTheme = untracked(this.theme); // Ignored ✅
  
  saveData(currentAction, currentTheme);
});
        `}
      />
      <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();  }
    )} />
    </div>

  
  </Slide>

  <Slide class="flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-6xl font-bold text-[#a5f3fc]">Read the value.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Ignore the dependency.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4">UNTRACKED.</h2></Transition>
    </div>
  </Slide>

  <Slide class="flex flex-col items-center justify-center">
    <div class="w-44 h-44 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-8xl text-[#0f172a]">🤫</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">For Angular Secrets</p>
  </Slide>
</Presentation>

<style>
  /* Cyberpunk Glows */
  .neon-text {
    text-shadow: 0 0 5px #22d3ee, 0 0 20px #22d3ee, 0 0 40px #22d3ee;
  }
  .neon-box {
    box-shadow: 0 0 20px #22d3ee, 0 0 50px #22d3ee;
  }

  /* Key Highlight Line */
  :global(.animotion-code-line.active) {
    background-color: rgba(34, 211, 238, 0.15) !important;
    border-left: 6px solid #22d3ee !important;
    box-shadow: inset 0 0 15px rgba(34, 211, 238, 0.2);
  }

  /* Entrance Animation */
  .zoom-in {
    animation: entrance 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
  @keyframes entrance {
    from { transform: scale(0) skewX(-12deg); opacity: 0; }
    to { transform: scale(1) skewX(-12deg); opacity: 1; }
  }
</style>
