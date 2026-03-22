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

http://localhost:5173/about
http://localhost:5173/presentation
http://localhost:5173/demo

Components-
Test, Sessions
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

```

Tip: **big bold text = higher retention**.

---

# 2️⃣ Camera Zoom Effect (Fireship Style)

Animotion doesn’t have camera by default, but you can fake it using **scale transforms**.

```svelte

```

This creates a **quick cinematic punch-in zoom**.

---

# 3️⃣ Glowing Code Typing Effect

Use slower stagger for typing.

```svelte

```

Then highlight the key line:

```ts

```

Viewers’ eyes automatically go there.

---

# 4️⃣ Neon Highlight Effect (Very Viral)

Add CSS glow:

```css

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

```

---

# 9️⃣ Viral CTA Slide

```svelte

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
