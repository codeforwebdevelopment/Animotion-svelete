<script lang="ts">
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  let code: ReturnType<typeof Code>

   const zoomSteps: Array<Array<[string, () => void]>> = [
    [
     [
        "2-3",   // 1. Import
        "5-6",   // 2. Create
        "8-9",   // 3. Read
        "11-12", // 4. Set
        "14-15", // 5. Update
        "17-18", // 6. Compute
        "20-21", // 7. Effect
        "23-24", // 8. Template
        "26-27", // 9. Bye async pipe
        "29-30", // 10. Glitch free
        "1-30"   // Reveal all for a split second
      ]
        ]
  ];
</script>

<Presentation>
  <Slide>
    <div class="flex flex-col items-center justify-center h-full">
      <h1 class="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 zoom-in">
        Angular Signals
      </h1>
      <p class="text-5xl font-bold mt-6">In 60 Seconds ⏱️</p>
    </div>
  </Slide>

  <Slide>
    <Code
    bind:this={code}
      lang="ts"
      theme="poimandres"
      code={`
// 1. Import
import { signal, computed, effect } from '@angular/core';

// 2. Create Signal
count = signal(0);

// 3. Read
console.log(this.count());

// 4. Set
this.count.set(1);

// 5. Update
this.count.update(c => c + 1);

// 6. Compute
computed signals for derived state
double = computed(() => this.count() * 2);

// 7. Effect
effect(() => console.log(this.count()));

// 8. Template
// <h1>{{ count() }}</h1>

// 9. Bye Async Pipe!
// No more RxJS boilerplate for state.

// 10. Glitch-Free!
// Diamond problem solved natively.
      `}
    />
    <Action actions={zoomSteps[0].map(([lines, zoomFn]) =>
      async () => { code.selectLines`${lines}`; zoomFn(); await autoNext(); }
    )} />
  </Slide>

  <Slide>
    <div class="flex flex-col items-center justify-center h-full text-7xl font-black space-y-8">
      <h2 class="text-blue-400">Reactive.</h2>
      <Transition><h2 class="text-green-400">Glitch-Free.</h2></Transition>
      <Transition><h2 class="text-purple-400">Zone-less.</h2></Transition>
    </div>
  </Slide>

  <Slide>
    <div class="flex flex-col items-center justify-center h-full">
      <h1 class="text-9xl font-black text-white pop-up">
        FOLLOW
      </h1>
      <p class="text-4xl text-gray-400 mt-8">For more Angular 🚀</p>
    </div>
  </Slide>
</Presentation>

<style>
  /* Hook Animation */
  .zoom-in {
    animation: zoom 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    transform: scale(0);
  }

  /* CTA Animation */
  .pop-up {
    animation: pop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
    transform: translateY(50px);
    opacity: 0;
  }

  @keyframes zoom {
    to { transform: scale(1); }
  }

  @keyframes pop {
    to { 
      transform: translateY(0);
      opacity: 1;
    }
  }
</style>