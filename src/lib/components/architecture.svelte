<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 1️⃣ Fireship Camera Zoom (Scale Transforms)
  const scale = tweened(1, { duration: 450, easing: cubicOut });
  const x = tweened(0, { duration: 450, easing: cubicOut });
  const y = tweened(0, { duration: 450, easing: cubicOut });

  function zoom(s: number, px: number, py: number) {
    $scale = s;
    $x = px;
    $y = py;
  }

  // 2️⃣ Auto-Advance Engine (4s per slide for 60s total)
  async function autoNext(next: () => void) {
    await new Promise(r => setTimeout(r, 4500));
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
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text">
      ARCHITECT
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">Angular at Scale 🏗️</p>
  </Slide>

  <Slide class="bg-[#0f172a] overflow-hidden flex items-center justify-center">
    <div 
      class="transition-transform duration-500 w-full"
      style="transform: scale({$scale}) translate({$x}px, {$y}px)"
    >
      <Code
      bind:this={code}

        lang="ts"
        theme="poimandres"
        class="code-glow text-xl"
        code={`
// 1. Feature Folders
src/app/features/billing/

// 2. Smart vs Dumb
@Component({ selector: 'ui-user-card' }) // Pure

// 3. Standalone
standalone: true, imports: [CommonModule]

// 4. State Stores
private state = signal(initialState);

// 5. Functional Interceptor
export const authInterceptor: HttpInterceptorFn = ...

// 6. Functional Guard
export const authGuard: CanActivateFn = ...

// 7. Injection Tokens
export const API_CONFIG = new InjectionToken<Config>('...');

// 8. Custom Providers
export function provideMyLib(config: Config) { ... }

// 9. Nx Library Boundaries
import { billing } from '@my-org/billing-data';

// 10. Module Federation
{ path: 'admin', loadChildren: () => loadRemoteModule(...) }
        `}
      />
        <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();  }
    )} />
    </div>

   
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-6xl font-bold text-[#a5f3fc]">Clean Design.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Separation of Concerns.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4">SCALABLE.</h2></Transition>
    </div>
  </Slide>

  <Slide class="bg-[#0f172a] flex flex-col items-center justify-center">
    <div class="w-44 h-44 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-8xl text-[#0f172a]">🏗️</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white">SUBSCRIBE</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">Build Better Architecture</p>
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
