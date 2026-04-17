<script>

  let currentSlide = $state(0);
  import { onMount } from 'svelte';
  import { scale, fade, fly } from 'svelte/transition';
  const duration = 1000;

  const slides = [
    { type: 'hook', title: "Angular Feature You're NOT Using 😳" },
    { type: 'problem', code: `ngOnDestroy() {\n  this.sub.unsubscribe();\n}` },
    { type: 'feature', code: `import { takeUntilDestroyed } from '@angular/core/rxjs-interop';` },
    {
      type: 'basic',
      code: `this.http.get('/api')\n  .pipe(takeUntilDestroyed())\n  .subscribe();`,
      highlight: '.pipe(takeUntilDestroyed())'
    },
    { type: 'diagram' },
    {
      type: 'advanced',
      code: `constructor(private destroyRef: DestroyRef) {}\n\nthis.stream$\n  .pipe(takeUntilDestroyed(this.destroyRef))\n  .subscribe();`
    },
    { type: 'compare' },
    { type: 'tip', code: `toSignal(this.http.get('/api'))` },
    { type: 'summary' },
    { type: 'cta' }
  ];

  function formatCode(code, highlight) {
    if (!highlight) return code;
    return code.replace(
      highlight,
      `<span class='highlight'>${highlight}</span>`
    );
  }

  onMount(() => {
    const interval = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
    }, duration);

    return () => clearInterval(interval);
  });
</script>

<style>
  :global(body) {
    margin: 0;
    font-family: Inter, sans-serif;
    /* background: #0f172a; */
    color: #ffffff;
    font-size: 2.2rem;

  }

  .container {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
  }

  .title {
    font-size: 2.5rem;
    color: #22d3ee;
    font-weight: bold;
  }

  pre {
    font-family: monospace;
    font-size: 2.2rem;
    text-align: left;
  }

  .highlight {
    color: #22d3ee;
    text-shadow: 0 0 10px #22d3ee;
  }

  .glow {
    animation: glow 1s infinite;
  }

  @keyframes glow {
    0% { text-shadow: 0 0 5px #22d3ee; }
    50% { text-shadow: 0 0 20px #22d3ee; }
    100% { text-shadow: 0 0 5px #22d3ee; }
  }

  .split {
    display: flex;
    gap: 2rem;
  }

  .box {
    padding: 1rem;
    border-radius: 10px;
    background: rgba(255,255,255,0.05);
  }
</style>

<div class="container">
  {#key currentSlide}
    {#if slides[currentSlide].type === 'hook'}
      <div in:scale={{ duration: 200 }} class="title">
        {slides[currentSlide].title}
      </div>

    {:else if slides[currentSlide].type === 'problem'}
      <pre in:fly={{ x: -200, duration: 300 }}>
{slides[currentSlide].code}
      </pre>

    {:else if slides[currentSlide].type === 'feature'}
      <pre in:fade class="glow">
{slides[currentSlide].code}
      </pre>

    {:else if slides[currentSlide].type === 'basic'}
      <pre in:fade>
{@html formatCode(slides[currentSlide].code, slides[currentSlide].highlight)}
      </pre>

    {:else if slides[currentSlide].type === 'diagram'}
      <div in:fade>
        <div>Component Destroyed</div>
        <div>↓</div>
        <div class="highlight">Auto Unsubscribe ✔</div>
      </div>

    {:else if slides[currentSlide].type === 'advanced'}
      <pre in:fly={{ y: 100, duration: 300 }}>
{slides[currentSlide].code}
      </pre>

    {:else if slides[currentSlide].type === 'compare'}
      <div class="split" in:fade>
        <div class="box">
          ❌ Old
          <pre>this.sub = new Subscription()</pre>
        </div>
        <div class="box highlight">
          ✅ New
          <pre>.pipe(takeUntilDestroyed())</pre>
        </div>
      </div>

    {:else if slides[currentSlide].type === 'tip'}
      <pre class="glow" in:scale>
{slides[currentSlide].code}
      </pre>

    {:else if slides[currentSlide].type === 'summary'}
      <div in:fade>
        <div>✅ No memory leaks</div>
        <div>✅ Cleaner code</div>
        <div>✅ Angular-native</div>
      </div>

    {:else if slides[currentSlide].type === 'cta'}
      <div class="title glow" in:scale>
        Follow for Angular Hacks ⚡
      </div>
    {/if}
  {/key}
</div>
