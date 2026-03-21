# Animotion Template

This is an Animotion presentation.

## Setup

Install dependencies:

```sh
pnpm i
```

Run the development server at http://localhost:5173/:

```sh
pnpm run dev
```

Build and preview deploy:

```sh
pnpm run build && pnpm run preview
```
https://animotion.pages.dev/docs/whats-new
https://svelte.dev/docs/svelte


<Slide class="h-full flex items-center justify-center">

<Transition entry="scale" duration={0.5}>
<p class="text-8xl font-black text-cyan-400">
Angular Devs
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-4xl mt-6">
Save These 10 Snippets 🚀
</p>
</Transition>


</Slide>

<!-- HOOK SLIDE -->

<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="scale" duration={0.6}>
<p class="text-7xl font-bold text-cyan-400">
10 Angular Snippets
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-3xl mt-6 text-white">
Every Developer Should Know
</p>
</Transition>

</Slide>


<!-- SNIPPET SLIDES -->

{#each snippets as snippet, i}

<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="fade" duration={0.4}>
<p class="text-5xl font-bold text-cyan-300">
{i + 1}. {snippet.title}
</p>
</Transition>


<Transition entry="slide-up" delay={0.2} class="mt-12">

<Code
bind:this={codeRefs[i]}
lang="ts"
theme="poimandres"
code={snippet.code}
options={{
duration:700,
stagger:0.3,
}}
/>

</Transition>


<Transition entry="fade" delay={0.6} class="mt-6">
<p class="text-2xl text-cyan-200">
{snippet.desc}
</p>
</Transition>


<Action
actions={[
async () => {
await codeRefs[i].selectLines`${snippet.highlight}`
},
async () => {
await codeRefs[i].selectLines`*`
}
]}
/>

</Slide>

{/each}


<!-- CTA SLIDE -->

<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="scale">
<p class="text-6xl font-bold text-cyan-400">
Angular Tips 🚀
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-3xl mt-6">
Follow for more dev content
</p>
</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center">

<Transition
do={async () => {
document.body.style.transform = "scale(1.1)"
await new Promise(r => setTimeout(r, 300))
document.body.style.transform = "scale(1)"

}}
>
<p class="text-3xl mt-6">
Follow for more dev content
</p>

</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center">

<Transition
>
<Code
lang="ts"
theme="poimandres"
code={`@Component({
 standalone:true,
 selector:'app-home',
 imports:[CommonModule]
})`}
options={{
duration:800,
stagger:0.35,
}}

/>

</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center">

<Transition class="highlight-line"
>
<Code
lang="ts"
theme="poimandres"
code={`@Component({
 standalone:true,
 selector:'app-home',
 imports:[CommonModule]
})`}
options={{
duration:800,
stagger:0.35,
}}

/>

</Transition>

</Slide>


Great — since you’re already using **Animotion**, I’ll help you build a **complete 15-second viral dev short structure** like the style used by creators such as Jeff Delaney and channels like Angular’s official YouTube. 🚀

The key to viral dev shorts is **retention pacing**: fast hook → rapid snippet reveals → visual focus → CTA.

---

# 🎬 15-Second Viral Script (Angular Cheat Sheet)

### ⏱ Timeline

| Time   | Scene       | Animation        |
| ------ | ----------- | ---------------- |
| 0–1s   | Hook        | Big zoom text    |
| 1–11s  | 10 snippets | Fast code reveal |
| 11–13s | Summary     | Flash highlights |
| 13–15s | CTA         | Follow animation |

---

# 1️⃣ Hook Slide (Most Important)

Make the viewer stop scrolling.

```svelte
<Slide class="h-full flex items-center justify-center">

<Transition entry="scale" duration={0.5}>
<p class="text-8xl font-black text-cyan-400">
Angular Devs
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-4xl mt-6">
Save These 10 Snippets 🚀
</p>
</Transition>

</Slide>
```

Tip: **big bold text = higher retention**.

---

# 2️⃣ Camera Zoom Effect (Fireship Style)

Animotion doesn’t have camera by default, but you can fake it using **scale transforms**.

```svelte
<Transition
do={async () => {
document.body.style.transform = "scale(1.1)"
await new Promise(r => setTimeout(r, 300))
document.body.style.transform = "scale(1)"
}}
>
```

This creates a **quick cinematic punch-in zoom**.

---

# 3️⃣ Glowing Code Typing Effect

Use slower stagger for typing.

```svelte
<Code
lang="ts"
theme="poimandres"
code={snippet.code}
options={{
duration:800,
stagger:0.35,
}}
/>
```

Then highlight the key line:

```ts
await code.selectLines`2`
```

Viewers’ eyes automatically go there.

---

# 4️⃣ Neon Highlight Effect (Very Viral)

Add CSS glow:

```css
.highlight-line {
background: rgba(0,255,255,0.1);
box-shadow: 0 0 12px rgba(0,255,255,0.7);
}
```

Your code highlight will look **cyberpunk**.

---

# 5️⃣ Auto-Advance Slides (For Shorts)

You don’t want manual slides.

Add timer:

```ts
async function autoNext(next){
await new Promise(r=>setTimeout(r,900))
next()
}
```

Then trigger:

```svelte
<Action
actions={[
async ({ next }) => autoNext(next)
]}
/>
```

Now slides move **automatically every 0.9s**.

---

# 6️⃣ Fast Snippet Slide Template

Use this for each snippet.

```svelte
<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="fade">
<p class="text-5xl font-bold text-cyan-300">
{snippet.title}
</p>
</Transition>

<Transition entry="slide-up" delay={0.2}>

<Code
bind:this={code}
lang="ts"
theme="poimandres"
code={snippet.code}
/>

</Transition>

<Action
actions={[
async () => {
await code.selectLines`${snippet.highlight}`
}
]}
/>

</Slide>
```

---

# 7️⃣ Rapid Snippet Order (Best Flow)

Use this order for maximum engagement:

1️⃣ Lifecycle Hook
2️⃣ Reactive Forms
3️⃣ HTTP API
4️⃣ Route Guard
5️⃣ Two-Way Binding
6️⃣ Lazy Loading
7️⃣ Environment Config
8️⃣ HTTP Interceptor
9️⃣ TrackBy
🔟 Standalone Components

This goes from **basic → advanced**, which keeps viewers watching.

---

# 8️⃣ Flash Summary Slide

This reinforces memory.

```svelte
<Slide class="h-full flex flex-col items-center justify-center">

<p class="text-6xl font-bold text-cyan-400">
Angular Cheat Sheet
</p>

<p class="text-3xl mt-8">
10 Snippets in 15 Seconds ⚡
</p>

</Slide>
```

---

# 9️⃣ Viral CTA Slide

```svelte
<Slide class="h-full flex flex-col items-center justify-center">

<Transition entry="scale">
<p class="text-7xl font-bold text-cyan-400">
Follow for
</p>
</Transition>

<Transition entry="fade" delay={0.3}>
<p class="text-5xl">
Daily Angular Tips 🚀
</p>
</Transition>

</Slide>
```

---

# 🎨 Color Palette (Dev-YouTube Style)

Use this combo:

| Color   | Use        |
| ------- | ---------- |
| #0f172a | background |
| #22d3ee | titles     |
| #a5f3fc | subtitles  |
| #ffffff | code       |

---

# 🎧 Sound Effects (Huge Impact)

Add:

• keyboard typing
• whoosh transition
• synth beat

Free sources:

* freesound
* pixabay audio

---

# 🚀 Pro Tip for Your Channel

Because you’re also writing **“Mastering Enterprise Angular”**, you can turn each chapter into **short videos**.

Example shorts series:

```
Angular in 15 seconds
RxJS in 15 seconds
Signals in 15 seconds
Angular performance tips
Angular architecture tips
```

That strategy grows dev channels fast.

---

✅ If you want, I can also show you:

**1️⃣ How to export Animotion videos directly as vertical YouTube Shorts**
**2️⃣ 7 viral dev-short formats used by top coding channels**
**3️⃣ How to create a reusable “Angular Tips Generator” template**

These will help you **produce dev shorts 10× faster.**
