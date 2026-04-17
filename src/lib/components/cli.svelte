
<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 1️⃣ Fireship Camera Zoom (Scale Transforms)
  const scale = tweened(1, { duration: 450, easing: cubicOut });
  const x = tweened(0, { duration: 450, easing: cubicOut });
  const y = tweened(0, { duration: 450, easing: cubicOut });

  function zoom(s, px, py) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // 2️⃣ Auto-Advance Engine (4s per slide for 60s total)
  async function autoNext(next) {
    await new Promise(r => setTimeout(r, 4500));
    next();
  }

    let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
   [
          ["2-3", () => zoom(1.8, 0, 320)],     // Basics
          ["5-6", () => zoom(1.9, -20, 240)],   // Dry Run
          ["8-9", () => zoom(1.7, 20, 160)],    // Flat Inline
          ["11-12", () => zoom(1.8, 0, 80)],    // Minimal
          ["14-15", () => zoom(2.0, -30, 0)],   // Ng Doc
          ["17-18", () => zoom(1.8, 30, -80)],  // Cache
          ["20-21", () => zoom(1.9, 0, -160)],  // Host
          ["23-24", () => zoom(1.7, -20, -240)],// Stats JSON
          ["26-27", () => zoom(1.6, 20, -320)], // Standalone
          ["29-30", () => zoom(1.5, 0, -400)]   // Force
        ]
  ];
</script>

<Presentation>
  <Slide class="bg-[#0f172a] text-white flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      CLI SECRETS
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">Terminal Hacks 💻</p>
  </Slide>

  <Slide class="bg-[#0f172a] overflow-hidden flex items-center justify-center">
    <div 
      class="transition-transform duration-500 w-full"
      style="transform: scale({$scale}) translate({$x}px, {$y}px)"
    >
      <Code
      bind:this={code}
        lang="bash"
        theme="poimandres"
        class="code-glow text-xl"
        code={`
# 1. The Basics
ng g c user

# 2. Test Without Breaking
ng g c user --dry-run

# 3. No Folders, Inline Everything
ng g c card -s -t --flat

# 4. Zero Boilerplate App
ng new my-app --minimal

# 5. Instant Official Docs
ng doc signal

# 6. Fix "Weird" Build Bugs
ng cache clean

# 7. Test on Your iPhone
ng serve --host 0.0.0.0

# 8. Find Huge Dependencies
ng build --stats-json

# 9. Auto-Migrate to Standalone
ng generate @angular/core:standalone

# 10. "God Mode" Update
ng update @angular/cli @angular/core --force
        `}
      />
       <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn(); }
    )} />
    </div>

  
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-6xl font-bold text-[#a5f3fc]">Code Faster.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Debug Smarter.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4">TERMINAL GOD.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-44 h-44 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-8xl text-[#0f172a]">⌨️</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest uppercase">Subscribe</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">Master Your Tooling</p>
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
