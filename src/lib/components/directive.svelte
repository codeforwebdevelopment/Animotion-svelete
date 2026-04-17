
<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 1️⃣ Fireship Camera Zoom
  const scale = tweened(1, { duration: 400, easing: cubicOut });
  const x = tweened(0, { duration: 400, easing: cubicOut });
  const y = tweened(0, { duration: 400, easing: cubicOut });

  function zoom(s, px, py) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // 2️⃣ Auto-Advance Engine (4s per slide)
  async function autoNext(next) {
    await new Promise(r => setTimeout(r, 4000));
    next();
  }

    let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
   [
          ["2-4", () => zoom(1.8, 0, 320)],       // 1. Trap
          ["6-7", () => zoom(1.9, -20, 240)],     // 2. Directive
          ["9-10", () => zoom(1.9, 20, 160)],     // 3. ExportAs
          ["12-13", () => zoom(1.7, 0, 80)],      // 4. Public API
          ["15-16", () => zoom(1.8, -30, 0)],     // 5. Template Hack
          ["18-19", () => zoom(1.8, 30, -80)],    // 6. Zero TS
          ["21-22", () => zoom(1.6, 0, -160)],    // 7. God Mode
          ["24-25", () => zoom(1.8, -20, -240)],  // 8. HostDirectives
          ["27-31", () => zoom(1.6, 0, -320)],    // 9. Expose Inputs
          ["33-34", () => zoom(1.5, 0, -420)]     // 10. Ultimate Clean
        ]
  ];
</script>

<Presentation>
  <Slide class="bg-[#0f172a] text-white flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      THE HACK
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">No More ViewChild 🚫</p>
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
        class="code-glow text-xl"
        code={`
// 1. The Boilerplate Trap
@ViewChild('pop') popover!: Popover;
// this.popover.open(); ❌

// 2. The Better Way
@Directive({ selector: '[popover]' })

// 3. The Secret Sauce (exportAs)
@Directive({ exportAs: 'popCtrl' })

// 4. Public API
open() { this.isOpen.set(true); }

// 5. The Template Variable Hack
// <div popover #myPop="popCtrl"></div>

// 6. Zero-TS Control
// <button (click)="myPop.open()">Open</button>

// 7. God Mode (Angular 15+)
@Component({ selector: 'user-card' })

// 8. Host Directives
hostDirectives: [PopoverDirective]

// 9. Exposing Inputs
hostDirectives: [{ 
  directive: PopoverDirective, 
  inputs: ['color'] 
}]

// 10. The Ultimate Clean UI
// <user-card color="blue" /> (No Wrappers!)
        `}
      />
       <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn(); }
    )} />
    </div>

  
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-6xl font-bold text-[#a5f3fc]">Zero ViewChild.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Pure Composition.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4">NO WRAPPERS.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-44 h-44 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-8xl text-[#0f172a]">🧩</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">Code Like An Architect</p>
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
