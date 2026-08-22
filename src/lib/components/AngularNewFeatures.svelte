<script lang="ts">
  import { Presentation, Slide, Code, Transition, Action } from '@animotion/core';

  let codeSpread: ReturnType<typeof Code>;
  let codeArrowSwitch: ReturnType<typeof Code>;
  let codeSignalForms: ReturnType<typeof Code>;
  let codeResource: ReturnType<typeof Code>;
  let codeServiceDI: ReturnType<typeof Code>;
  let codeBoundary: ReturnType<typeof Code>;
  let codeAria: ReturnType<typeof Code>;
  let codeWebMCP: ReturnType<typeof Code>;
</script>

<Presentation
  options={{
    history: true,
    transition: 'slide',
    controls: true,
    progress: true
  }}
>
  <!-- SLIDE 1: HOOK / HERO -->
  <Slide class=" flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] text-white p-8">
    <div class="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-10">
      <img src="/ang1.png" alt="Angular Logo" class="w-[550px] animate-pulse" />
    </div>

    <Transition entry="scale" duration={0.6}>
      <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/40 text-red-300 font-semibold tracking-wider text-s uppercase mb-6 shadow-lg shadow-red-500/10">
        <span class="inline-flex h-3 w-3 rounded-full bg-red-400"></span>
         Ecosystem Update
      </div>
    </Transition>

    <Transition entry="slide-up" delay={0.2} duration={0.7}>
      <h1 class="text-7xl md:text-8xl font-black text-center tracking-tight leading-none">
        <span class="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-400 to-cyan-400">ANGULAR</span>
        <br />
        <span class="text-white drop-shadow-2xl">NEW ERA OF FEATURES</span>
      </h1>
    </Transition>

    <Transition entry="fade" delay={0.5} duration={0.6}>
      <p class="mt-8 text-s md:text-3xl text-slate-300 max-w-3xl text-center font-medium leading-relaxed">
        An absolute mountain of new capabilities dropped. <br />
        <span class="text-cyan-400 font-bold">Here is everything you need to know! </span>
      </p>
    </Transition>

    <Transition entry="fade" delay={0.8} duration={0.5}>
      <div class="mt-10 flex flex-wrap justify-center gap-3 max-w-4xl text-s font-semibold">
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-cyan-300">Spread & Arrows</span>
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-pink-300">Signal Forms</span>
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-amber-300">resource & httpResource</span>
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-purple-300">@Service & Async DI</span>
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-emerald-300">@boundary API</span>
        <span class="px-4 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-blue-300">TypeScript 6 & WebMCP</span>
      </div>
    </Transition>
  </Slide>

  <!-- SLIDE 2: ROADMAP / 5 PILLARS -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0b0f19] text-white px-10 ">
    <Transition entry="fade" duration={0.4}>
      <div class="text-center mb-8">
        <span class="text-s font-bold tracking-widest text-cyan-400 uppercase">The 360 Breakdown</span>
        <h2 class="text-5xl font-black text-white mt-1">I will cover these topics in detail in new video. Here is basic idea</h2>
      </div>
    </Transition>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
      <!-- Card 1 -->
      <Transition entry="slide-up" delay={0.2}>
        <div class="p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-xl flex flex-col ">
          <div class="text-4xl mb-3"></div>
          <h3 class="text-s font-bold text-cyan-300 mb-2">Template Magic</h3>
          <ul class="text-slate-300 text-s space-y-1.5 flex-1">
            <li>• Spread syntax in templates</li>
            <li>• Inline arrow functions</li>
            <li>• Robust <code class="text-cyan-200">@switch</code> block</li>
            <li>• Comments inside HTML tags</li>
          </ul>
        </div>
      </Transition>

      <!-- Card 2 -->
      <Transition entry="slide-up" delay={0.4}>
        <div class="p-6 rounded-2xl bg-slate-900/90 border border-pink-500/30 shadow-xl flex flex-col ">
          <div class="text-4xl mb-3"></div>
          <h3 class="text-s font-bold text-pink-300 mb-2">Reactivity 2.0</h3>
          <ul class="text-slate-300 text-s space-y-1.5 flex-1">
            <li>• Composable Signal Forms</li>
            <li>• <code class="text-pink-200">resource()</code> Async API</li>
            <li>• <code class="text-pink-200">httpResource()</code> Integration</li>
            <li>• Direct signal state binding</li>
          </ul>
        </div>
      </Transition>

      <!-- Card 3 -->
      <Transition entry="slide-up" delay={0.6}>
        <div class="p-6 rounded-2xl bg-slate-900/90 border border-purple-500/30 shadow-xl flex flex-col ">
          <div class="text-4xl mb-3">️</div>
          <h3 class="text-s font-bold text-purple-300 mb-2">Under The Hood</h3>
          <ul class="text-slate-300 text-s space-y-1.5 flex-1">
            <li>• New <code class="text-purple-200">@Service</code> decorator</li>
            <li>• Asynchronous DI</li>
            <li>• Router API enhancements</li>
            <li>• Change detection evolutions</li>
          </ul>
        </div>
      </Transition>

     
    </div>
  </Slide>

  <Slide>
     <!-- Card 4 -->
      <Transition entry="slide-up" delay={0.8}>
        <div class="p-6 rounded-2xl bg-slate-900/90 border border-emerald-500/30 shadow-xl flex flex-col ">
          <div class="text-4xl mb-3"></div>
          <h3 class="text-s font-bold text-emerald-300 mb-2">Safety & Agentic</h3>
          <ul class="text-slate-300 text-s space-y-1.5 flex-1">
            <li>• <code class="text-emerald-200">@boundary</code> error handling</li>
            <li>• TypeScript 6 support</li>
            <li>• Angular Aria primitives</li>
            <li>• Experimental WebMCP</li>
          </ul>
        </div>
      </Transition>
  </Slide>

  <!-- SLIDE 3: TEMPLATE MAGIC - SPREAD & COMMENTS -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-s font-black uppercase rounded-full border border-cyan-500/30">01 / Template Magic</span>
          <span class="text-slate-400 text-s font-semibold">Zero Boilerplate</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Spread Syntax & HTML Comments</h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Pass full prop objects directly and document your markup inside tags without breaking syntax.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeSpread}
            lang="html"
            theme="poimandres"
            class="code-glow text-xl"
            code={`<!-- 1. Spread Syntax: Pass props effortlessly -->
<user-card
  {...userProfile()}
  class="shadow-xl rounded-2xl"
/>

<!-- 2. Comments INSIDE HTML Elements now fully supported! -->
<button
  <!-- Analytics tracking ID for conversion metrics -->
  data-action="checkout"
  [disabled]="isCartEmpty()"
  (click)="submitOrder()">
  Complete Checkout
</button>`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeSpread.selectLines`1-5`; },
          async () => { await codeSpread.selectLines`7-14`; },
          async () => { await codeSpread.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 4: TEMPLATE MAGIC - ARROW FUNCTIONS & @SWITCH -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-s font-black uppercase rounded-full border border-cyan-500/30">02 / Template Magic</span>
          <span class="text-slate-400 text-s font-semibold">Expressive Syntax</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Arrow Functions & Robust @switch</h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Inline arrow functions in event handlers + clean declarative control flow with reduced boilerplate.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeArrowSwitch}
            lang="html"
            theme="poimandres"
            code={`<!-- 1. Inline Arrow Functions in Event Bindings -->
<button (click)="() => handleSelect(item.id, index)">
  Select #{ index + 1 }
</button>

<!-- 2. Robust, Less Boilerplate @switch block -->
@switch (paymentStatus()) {
  @case ('completed') {
    <success-badge [txId]="transactionId()" />
  }
  @case ('pending') {
    <loading-spinner message="Verifying with bank..." />
  }
  @default {
    <retry-prompt (retry)="retryPayment()" />
  }
}`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeArrowSwitch.selectLines`1-4`; },
          async () => { await codeArrowSwitch.selectLines`6-17`; },
          async () => { await codeArrowSwitch.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 5: SIGNAL FORMS -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-pink-500/20 text-pink-300 text-s font-black uppercase rounded-full border border-pink-500/30">03 / Reactivity</span>
          <span class="text-slate-400 text-s font-semibold">Composable & Type-Safe</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Signal Forms Are Here! </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Say goodbye to complex FormBuilder setups. Signal Forms deliver native reactive state and composition.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeSignalForms}
            lang="ts"
            theme="poimandres"
            class="code-glow text-xl"
            code={`import { signalForm, formControl, validators } from '@angular/forms/signals';

@Component({ ... })
export class RegisterComponent {
  // Composable, deeply reactive signal form
  registerForm = signalForm({
    username: formControl('', [validators.required, 
    validators.minLength(3)]),
    email: formControl('', [validators.required, 
    validators.email]),
    credentials: signalForm({
      password: formControl('', [validators.required, 
      validators.minLength(8)])
    })
  });

  // Reactive state derived directly from Signals
  canSubmit = computed(() => this.registerForm.valid() 
  && !this.isPending());
}`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeSignalForms.selectLines`1`; },
          async () => { await codeSignalForms.selectLines`5-12`; },
          async () => { await codeSignalForms.selectLines`14-15`; },
          async () => { await codeSignalForms.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 6: ASYNCHRONOUS REACTIVITY - RESOURCE & HTTPRESOURCE -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-amber-500/20 text-amber-300 text-s font-black uppercase rounded-full border border-amber-500/30">04 / Async Frontier</span>
          <span class="text-slate-400 text-s font-semibold">Native Async Signals</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">resource & httpResource APIs </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Connect promises, asynchronous loaders, and HTTP streams directly into fine-grained reactive signals.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeResource}
            lang="ts"
            theme="poimandres"
            code={`import { Component, signal, resource, httpResource } from '@angular/core';

@Component({ ... })
export class ProductCatalog {
  categoryId = signal('electronics');

  // 1. Generic async resource loader
  categories = resource({
    loader: async () => fetch('/api/categories')
    .then(r => r.json())
  });

  // 2. Dedicated httpResource with automatic reactive refetching
  products = httpResource(() =>
   \`/api/products?cat=\${this.categoryId()}\`);

  // Instant reactive helpers:
  // products.value() | products.isLoading() | products.error()
}`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeResource.selectLines`7-10`; },
          async () => { await codeResource.selectLines`12-13`; },
          async () => { await codeResource.selectLines`15-17`; },
          async () => { await codeResource.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 7: @SERVICE & ASYNCHRONOUS DI -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-purple-500/20 text-purple-300 text-s font-black uppercase rounded-full border border-purple-500/30">05 / Core Architecture</span>
          <span class="text-slate-400 text-s font-semibold">Modern DI System</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">The @Service Decorator & Async DI </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          A dedicated decorator for services and true Asynchronous Dependency Injection for code splitting.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeServiceDI}
            lang="ts"
            theme="poimandres"
            code={`import { Service, injectAsync } from '@angular/core';

// 1. The brand new dedicated @Service decorator
@Service({ providedIn: 'root' })
export class PaymentGateway {
  process(amount: number) { /* secure token processing */ }
}

// 2. Asynchronous Dependency Injection (Lazy loaded on demand)
@Component({ ... })
export class AnalyticsWidget {
  async init3DViewer() {
    const ThreeRenderer = await injectAsync(() 
    => import('./renderer.service'));
    ThreeRenderer.renderScene('#viewport');
  }
}`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeServiceDI.selectLines`3-7`; },
          async () => { await codeServiceDI.selectLines`9-16`; },
          async () => { await codeServiceDI.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 8: ROUTER ENHANCEMENTS & CHANGE DETECTION -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-blue-500/20 text-blue-300 text-s font-black uppercase rounded-full border border-blue-500/30">06 / Under The Hood</span>
          <span class="text-slate-400 text-s font-semibold">Speed & Navigation</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Router Boosts & Change Detection </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Massive routing API improvements paired with next-generation fine-grained change detection.
        </p>
      </Transition>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        <Transition entry="slide-up" delay={0.2}>
          <div class="p-6 rounded-2xl bg-slate-900/90 border border-blue-500/30 shadow-xl flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-2"></div>
              <h3 class="text-s font-bold text-blue-300 mb-2">Router Enhancements</h3>
              <p class="text-slate-300 text-s leading-relaxed mb-4">
                Cleaner functional guards, strongly-typed route params, and blazing-fast streaming navigation pipeline.
              </p>
            </div>
            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-s text-blue-200">
              canActivate: [() => inject(Auth).check()]
            </div>
          </div>
        </Transition>

        <Transition entry="slide-up" delay={0.4}>
          <div class="p-6 rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-xl flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-2">️</div>
              <h3 class="text-s font-bold text-cyan-300 mb-2">Change Detection Evolutions</h3>
              <p class="text-slate-300 text-s leading-relaxed mb-4">
                Signal-based direct updates eliminate dirty checking cycles. Paving the road for standard Zoneless performance.
              </p>
            </div>
            <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-s text-cyan-200">
              provideZonelessChangeDetection()
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </Slide>

  <!-- SLIDE 9: @BOUNDARY & TYPESCRIPT 6 -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-s font-black uppercase rounded-full border border-emerald-500/30">07 / Resilience & Tooling</span>
          <span class="text-slate-400 text-s font-semibold">Error Isolation</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">@boundary API & TypeScript 6 ️</h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Catch template runtime errors locally without crashing the whole application, backed by full TypeScript 6 support.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeBoundary}
            lang="html"
            theme="poimandres"
            code={`<!-- 1. The @boundary API: Localized Template Error Boundary -->
@boundary {
  <financial-crypto-ticker [feed]="realtimeStockSocket()" />
} @catch (err) {
  <div class="p-4 rounded-xl bg-red-950/60">
    <p class="font-bold">Widget temporarily unavailable</p>
    <button (click)="retryConnection()">Reconnect</button>
  </div>
}

<!-- 2. TypeScript 6 Ready: Full type inference & modern ECMAScript features -->`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeBoundary.selectLines`1-4`; },
          async () => { await codeBoundary.selectLines`5-10`; },
          async () => { await codeBoundary.selectLines`12`; },
          async () => { await codeBoundary.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 10: ANGULAR ARIA PRIMITIVES -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0f172a] text-white px-8 ">
    <div class="max-w-6xl w-full flex flex-col items-center">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-s font-black uppercase rounded-full border border-indigo-500/30">08 / Accessibility</span>
          <span class="text-slate-400 text-s font-semibold">Inclusive By Default</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Angular Aria Primitives </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Headless, accessible UI primitives for all users with zero styling constraints.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeAria}
            lang="html"
            theme="poimandres"
            code={`<!-- Install accessible primitives -->
// npm install @angular/aria

<!-- Headless, 100% accessible combobox & menu primitives -->
<div aria-combobox [ariaExpanded]="isOpen()">
  <input
    aria-autocomplete="list"
    [(ngModel)]="searchQuery"
    placeholder="Search destinations..."
  />

  @if (isOpen()) {
    <div aria-listbox class="custom-dropdown-theme">
      @for (item of filteredCities(); track item.id) {
        <div aria-option [value]="item">{{ item.name }}</div>
      }
    </div>
  }
</div>`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeAria.selectLines`1-2`; },
          async () => { await codeAria.selectLines`4-10`; },
          async () => { await codeAria.selectLines`12-18`; },
          async () => { await codeAria.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 11: WEBMCP & AGENTIC FUTURE -->
  <Slide class=" flex flex-col justify-center items-center bg-[#0b0f19] text-white px-8  relative overflow-hidden">
    <div class="pointer-events-none absolute -right-20 -top-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
    <div class="pointer-events-none absolute -left-20 -bottom-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl w-full flex flex-col items-center relative z-10">
      <Transition entry="fade" duration={0.4}>
        <div class="flex items-center gap-3 mb-2">
          <span class="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-300 text-s font-black uppercase rounded-full border border-fuchsia-500/30">09 / The Horizon</span>
          <span class="text-slate-400 text-s font-semibold">AI + Angular</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-center text-white mb-2">Charting The Agentic Future: WebMCP </h2>
        <p class="text-s text-slate-300 text-center mb-6 max-w-2xl">
          Experimental WebMCP brings Model Context Protocol into browser applications for seamless AI agent workflows.
        </p>
      </Transition>

      <Transition entry="slide-up" delay={0.2} class="w-full max-w-4xl">
        <div class="shadow-2xl rounded-2xl overflow-hidden border border-slate-700 bg-slate-950/80">
          <Code
            bind:this={codeWebMCP}
            lang="ts"
            theme="poimandres"
            code={`import { provideWebMCP, registerAgentTool } from '@angular/ai-experimental';

export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Initialize WebMCP protocol in the browser
    provideWebMCP({
      appName: 'EnterprisePortal',
      capabilities: ['dom-introspection', 'agent-actions',
       'signal-telemetry']
    })
  ]
};

// 2. Expose safe tools for AI agents to query & automate
registerAgentTool({
  name: 'fetchActiveOrders',
  description: 'Retrieves current active orders for the 
  authenticated user',
  handler: async () => inject(OrderService).getActiveOrders()
});`}
            options={{ duration: 600, stagger: 0.2 }}
          />
        </div>
      </Transition>

      <Action
        actions={[
          async () => { await codeWebMCP.selectLines`5-10`; },
          async () => { await codeWebMCP.selectLines`14-18`; },
          async () => { await codeWebMCP.selectLines`*`; }
        ]}
      />
    </div>
  </Slide>

  <!-- SLIDE 12: CALL TO ACTION & COMMUNITY -->
  <Slide class=" flex flex-col justify-center items-center bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] text-white p-8 relative">
    <Transition entry="scale" duration={0.5}>
      <div class="p-4 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-4xl mb-4 shadow-xl">
        
      </div>
    </Transition>

    <Transition entry="slide-up" delay={0.2} duration={0.6}>
      <h2 class="text-5xl md:text-7xl font-black text-center tracking-tight leading-tight">
        Which Feature Are You <br />
        <span class="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-pink-400 to-cyan-400">
          Most Hyped For?
        </span>
      </h2>
    </Transition>

    <Transition entry="fade" delay={0.4} duration={0.5}>
      <p class="mt-6 text-s text-slate-300 text-center max-w-2xl">
         Drop your thoughts in the comments below! <br />
        Detailed deep-dive videos on every feature are on the way.
      </p>
    </Transition>

    <Transition entry="slide-up" delay={0.6} duration={0.5}>
      <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <div class="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 font-bold text-xl text-white shadow-2xl shadow-red-500/30 hover:scale-105 transition-transform cursor-pointer">
          <span></span> Subscribe for Dev Updates
        </div>
        <div class="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-800/80 border border-slate-700 font-bold text-xl text-cyan-300 shadow-xl">
          <span></span> Follow for More Angular
        </div>
      </div>
    </Transition>
  </Slide>
</Presentation>

<style>
  :global(.reveal pre) {
    box-shadow: none !important;
  }
  :global(.reveal code) {
    font-size: 2.05rem !important;
    line-height: 1.45 !important;
  }
  ul {
  list-style: none;
}
</style>
