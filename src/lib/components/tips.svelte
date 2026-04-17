
<script>
  import { Presentation, Slide, Code, Action, Transition } from '@animotion/core';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  // 2️⃣ Fireship Camera Zoom State
  const presentationScale = tweened(1, { duration: 250, easing: cubicOut });

  // 5️⃣ & 6️⃣ Auto-Advance Slides (For Shorts)
  async function autoNext(next) {
    await new Promise(r => setTimeout(r, 900)); // Visible for 0.9s
    next();
  }

  // Effect to trigger zoom on slide change
  let currentSlide = 0;
  $effect(() => {
  if (currentSlide > 0) {
    presentationScale.set(1.5, { duration: 150 });
    setTimeout(() => presentationScale.set(1, { duration: 250 }), 150);
  }
});
</script>

<Presentation class="bg-[#0f172a] text-[#ffffff]" style="transform: scale({$presentationScale})">
  
  <Slide on:in={() => currentSlide = 0} class="flex flex-col items-center justify-center">
    <h1 class="text-9xl font-black italic tracking-tighter text-[#22d3ee] transform -skew-x-12 zoom-in neon-text uppercase">
      SAVE 50
    </h1>
    <p class="text-5xl font-bold mt-4 text-[#a5f3fc]">Angular Lines ⏱️</p>
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`@NgModule({ declarations: [MyComponent] })`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`declarations: [Header, Footer, List, Card]`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`imports: [CommonModule, RouterModule, ReactiveFormsModule]`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`bootstrap: [AppComponent]`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="html" stagger={0.2} code={`<div *ngFor="let item of list"> {{item.id}} </div>`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="html" stagger={0.2} code={`<ng-template *ngIf="isTrue; else DoThis"> <p>nested div</p> </ng-template>`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="html" stagger={0.2} code={`@for (item of list; track item.id) { {{item.id}} }`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="html" stagger={0.2} code={`@if (isTrue) { <p>Much better!</p> } @else { ... }`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`@Component({ standalone: true, imports: [SharedCard] })`}/>
    
  </Slide>

  <Slide class="flex items-center justify-center">
    <Code lang="ts" stagger={0.2} code={`export class UnifiedSingleFileComponent {}`}/>
    
  </Slide>


  <Slide class="flex flex-col items-center justify-center">
    <div class="grid grid-cols-1 gap-6 text-center">
      <h2 class="text-7xl font-bold text-[#a5f3fc]">50 Lines Gone.</h2>
      <Transition><h2 class="text-7xl font-bold text-white">Clean Code.</h2></Transition>
      <Transition><h2 class="text-8xl font-black text-[#22d3ee] neon-text mt-4 tracking-widest uppercase">STANDALONE.</h2></Transition>
    </div>
  </Slide>

  <Slide class="flex flex-col items-center justify-center">
    <div class="w-40 h-40 bg-[#22d3ee] rounded-full flex items-center justify-center animate-bounce neon-box">
      <span class="text-7xl text-[#0f172a]">🔥</span>
    </div>
    <h1 class="text-8xl font-black mt-10 text-white tracking-widest">FOLLOW</h1>
    <p class="text-3xl text-[#a5f3fc] mt-6 font-mono">For Daily Dev Secrets</p>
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

  /* Entrance Animation for Hook */
  .zoom-in {
    animation: entrance 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    transform: scale(0) skewX(-12deg);
  }

  @keyframes entrance {
    to { transform: scale(1) skewX(-12deg); }
  }
</style>
