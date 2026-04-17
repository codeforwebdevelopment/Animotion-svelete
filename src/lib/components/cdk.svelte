
<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // Fireship-style camera state
  const scale = tweened(1, { duration: 300, easing: cubicOut });
  const x = tweened(0, { duration: 300, easing: cubicOut });
  const y = tweened(0, { duration: 300, easing: cubicOut });

  function zoomTo(s, px, py) {
    $scale = s;
    $x = px;
    $y = py;
  }

   let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
    [
           ["2-3", () => zoomTo(1.5, 0, 150)],    // Drag
          ["5-6", () => zoomTo(1.8, 50, 100)],   // Overlay
          ["8-9", () => zoomTo(1.5, -20, 50)],   // Scroll
          ["11-12", () => zoomTo(2, 0, 0)],      // Clipboard
          ["14-15", () => zoomTo(1.6, 30, -50)], // Focus
          ["17-18", () => zoomTo(1.8, 0, -100)], // Listbox
          ["20-21", () => zoomTo(1.5, -40, -150)],// Stepper
          ["23-24", () => zoomTo(1.9, 20, -200)],// Portal
          ["26-27", () => zoomTo(1.4, 0, -250)], // Breakpoints
          ["29-30", () => zoomTo(2.2, 0, -300)], // Table
        ]
  ];
</script>

<Presentation>
  <Slide on:in={() => zoomTo(1, 0, 0)}>
    <div class="flex flex-col items-center justify-center h-full">
      <h1 class="text-9xl font-black italic tracking-tighter text-yellow-400 uppercase transform -skew-x-12">
        STOP! 🛑
      </h1>
      <p class="text-5xl font-bold mt-4 text-white">Angular CDK is Cracked.</p>
    </div>
  </Slide>

  <Slide class="overflow-hidden">
    <div 
      class="transition-transform duration-300 h-full w-full flex items-center justify-center"
      style="transform: scale({$scale}) translate({$x}px, {$y}px)"
    >
      <Code
      bind:this={code}
        lang="ts"
        theme="poimandres"
        code={`
// 1. Drag Drop
<div cdkDrag>Drag me</div>

// 2. Overlay
this.overlay.create();

// 3. Virtual Scroll
<cdk-virtual-scroll-viewport itemSize="50">

// 4. Clipboard
this.clipboard.copy('Hello');

// 5. Focus Trap
<div cdkTrapFocus>...</div>

// 6. Listbox
<ul cdkListbox>...</ul>

// 7. Stepper
<cdk-stepper>...</cdk-stepper>

// 8. Portals
<ng-template cdkPortal>...</ng-template>

// 9. Breakpoints
this.observer.observe('(max-width: 600px)');

// 10. Table
<table cdk-table [dataSource]="data"></table>
        `}
      />
    </div>
     <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn();}
    )} />
  </Slide>

  <Slide on:in={() => zoomTo(1, 0, 0)}>
    <div class="grid grid-cols-1 gap-4 text-center">
      <h2 class="text-7xl font-bold text-red-500 line-through">Styling</h2>
      <Transition><h2 class="text-8xl font-black text-green-500">LOGIC ONLY</h2></Transition>
      <Transition><p class="text-4xl text-gray-300">Angular CDK > Everything</p></Transition>
    </div>
  </Slide>

  <Slide>
    <div class="flex flex-col items-center justify-center">
      <div class="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center animate-bounce">
        <span class="text-5xl">🔔</span>
      </div>
      <h1 class="text-7xl font-black mt-8">SUBSCRIBE</h1>
      <p class="text-2xl text-yellow-400 mt-4 italic">Level up your Angular game</p>
    </div>
  </Slide>
</Presentation>

<style>
  :global(body) {
    background-color: #000;
    color: #fff;
  }
</style>
