<script lang="ts">
	import { Action, Code, Presentation, Slide, Transition } from "@animotion/core"
	let planCode: ReturnType<typeof Code>
	let guidesCode: ReturnType<typeof Code>
	let submissionCode: ReturnType<typeof Code>
	let currentSlide = $state(1)
	const totalSlides = 8

</script>
<Presentation options={{ history: true, transition: 'slide', controls: true, progress: true }}>
<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400" id="slide-counter">1 / {totalSlides}</div>

	<Transition entry="scale" duration={0.6}>
		<p class="text-5xl font-bold text-cyan-400 drop-shadow-lg">
			Welcome To The neweraofcoding Community Launch!
		</p>
	</Transition>

	<Transition entry="fade" delay={0.3} duration={0.5}>
		<p class="text-3xl mt-6 text-cyan-300">
			Strong Tech Devs Community Kickoff 
		</p>
	</Transition>

	<Transition
		do={async () => {
			document.body.style.transform = "scale(1.1)"
			await new Promise(r => setTimeout(r, 300))
			document.body.style.transform = "scale(1)"
		}}
		delay={0.8}
	>
		<div class="mt-8 text-2xl">🚀</div>
	</Transition>

</Slide>


<!-- Slide 1: Why We're Here (Title Slide) -->
<Slide class="h-full flex flex-col items-center justify-center overflow-hidden">
  <div class="h-full w-full flex">
    
    <!-- Left content -->
    <div class="flex-1 flex flex-col justify-center px-10 py-8">
      <Transition entry="fade" duration={0.4}>
        <p class="text-sm font-bold tracking-widest text-red-400 uppercase mb-3">
          Angular Developer Community
        </p>
      </Transition>
      <Transition entry="slide-up" delay={0.2}>
        <p class="text-6xl font-bold text-white leading-tight">
          Why We're<br/>Here
        </p>
      </Transition>
      <Transition entry="slide-up" delay={0.4}>
        <ul class="mt-8 space-y-3 text-xl text-slate-300">
          <li> Foster Collaboration Around Angular</li>
          <li>Share Best Practices & Lessons Learned</li>
          <li> Support Personal & Team Growth</li>
        </ul>
      </Transition>
    </div>

    <!-- Right red panel -->
    <Transition entry="fade" duration={0.6}>
      <div class="w-72 bg-red-600 flex flex-col items-center justify-center">
        <p class="text-5xl font-black text-white">Angular</p>
        <p class="text-xl text-red-200 mt-2">Developer</p>
        <p class="text-xl text-red-200">Community</p>
      </div>
    </Transition>

  </div>
</Slide>


<!-- Slide 2: Why Angular? -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">Why Angular?</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-8">Built for Scale. Backed by Google.</p>
  </Transition>

  <div class="grid grid-cols-3 gap-5 flex-1">
    {#each [
      { n: "01", label: "Enterprise-Ready", desc: "Scalable architecture for large teams and complex apps" },
      { n: "02", label: "Google-Supported", desc: "Long-term support, regular releases & official backing" },
      { n: "03", label: "Strong Tooling",   desc: "Opinionated framework for consistency across codebases" },
    ] as item, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.15}>
        <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col h-full">
          <p class="text-4xl font-black text-red-500 mb-3">{item.n}</p>
          <p class="text-lg font-bold text-white mb-2">{item.label}</p>
          <p class="text-slate-400 text-sm">{item.desc}</p>
        </div>
      </Transition>
    {/each}
  </div>

</Slide>


<!-- Slide 3: Community Goals -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">Community Goals</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-6">What We're Building Together</p>
  </Transition>

  <div class="grid grid-cols-2 gap-5 flex-1">
    {#each [
      { title: "Network & Collaboration", items: ["Build A Network Of Angular Developers", "Encourage Learning Via Peer Sessions", "Enable Cross-Team Knowledge Sharing"] },
      { title: "Shared Resources",        items: ["Create Reusable Patterns & Components", "Angular Certification Pathway", "Angular Quiz Fridays (Weekly 3 Questions)"] },
    ] as card, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.15}>
        <div class="bg-slate-800 rounded-xl p-6 border-t-4 border-red-500 h-full">
          <p class="text-lg font-bold text-white mb-4">{card.title}</p>
          <ul class="space-y-2">
            {#each card.items as item}
              <li class="text-slate-300 text-sm flex gap-2"><span class="text-red-400">•</span>{item}</li>
            {/each}
          </ul>
        </div>
      </Transition>
    {/each}
  </div>

  <!-- Banner -->
  <Transition entry="slide-up" delay={0.5}>
    <div class="mt-4 bg-red-600 rounded-lg px-6 py-3">
      <p class="text-white font-bold text-base">🎤 Invite External Speakers — Angular GDEs & Community Leaders</p>
    </div>
  </Transition>

</Slide>


<!-- Slide 4: What You Can Expect -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">What You Can Expect</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-6">Regular. Practical. Community-Driven.</p>
  </Transition>

  <div class="grid grid-cols-2 gap-4 flex-1">
    {#each [
      { icon: "📅", label: "Regular Meetups",  desc: "Monthly or bi-weekly sessions" },
      { icon: "⚡", label: "Lightning Talks",  desc: "Demos and live Q&A sessions" },
      { icon: "🩺", label: "Code Clinics",     desc: "Peer mentorship and code reviews" },
      { icon: "🛠️", label: "Tips & Tools",     desc: "Angular productivity boosts" },
    ] as item, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.1}>
        <div class="bg-slate-800 rounded-xl p-5 border-l-4 border-red-500 flex items-center gap-4 h-full">
          <span class="text-3xl">{item.icon}</span>
          <div>
            <p class="text-white font-bold text-base">{item.label}</p>
            <p class="text-slate-400 text-sm">{item.desc}</p>
          </div>
        </div>
      </Transition>
    {/each}
  </div>

</Slide>


<!-- Slide 5: Who Should Join? -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">Who Should Join?</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-6">This Community Is For You If…</p>
  </Transition>

  <div class="flex flex-col gap-3 flex-1 justify-center">
    {#each [
      "Frontend Engineers working with Angular",
      "Teams using or migrating to Angular",
      "Developers interested in learning Angular",
      "Tech Leads driving UI consistency",
    ] as item, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.12}>
        <div class="bg-slate-800 rounded-xl px-6 py-4 flex items-center gap-5 border border-slate-700">
          <span class="text-3xl font-black text-red-500 w-8">0{i + 1}</span>
          <p class="text-white text-lg">{item}</p>
        </div>
      </Transition>
    {/each}
  </div>

</Slide>


<!-- Slide 6: First Event Agenda -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">First Event Agenda</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-6">Here's What's Happening</p>
  </Transition>

  <div class="grid grid-cols-2 gap-4 flex-1">
    {#each [
      { n: "01", title: "Welcome & Introduction", desc: "Meet the community and facilitators" },
      { n: "02", title: "Angular Talk / Demo",    desc: "Short, practical session from a team member" },
      { n: "03", title: "Open Discussion",        desc: "Challenges & opportunities across teams" },
      { n: "04", title: "Feedback & Ideas",       desc: "Shape the agenda for next sessions" },
    ] as step, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.12}>
        <div class="bg-slate-800 rounded-xl p-5 border border-slate-700 flex gap-4 items-start h-full">
          <p class="text-3xl font-black text-red-500">{step.n}</p>
          <div>
            <p class="text-white font-bold text-base">{step.title}</p>
            <p class="text-slate-400 text-sm mt-1">{step.desc}</p>
          </div>
        </div>
      </Transition>
    {/each}
  </div>

</Slide>


<!-- Slide 7: Stay Connected -->
<Slide class="h-full flex flex-col justify-center overflow-hidden px-10 py-6">

  <Transition entry="fade" duration={0.3}>
    <p class="text-xs font-bold tracking-widest text-red-400 uppercase mb-2">How To Stay Connected</p>
  </Transition>
  <Transition entry="slide-up" delay={0.1}>
    <p class="text-5xl font-bold text-white mb-6">Find Us Where You Work</p>
  </Transition>

  <div class="grid grid-cols-2 gap-4 flex-1">
    {#each [
      { icon: "💬", label: "Slack / Discord",  desc: "#angular-dev channel" },
      { icon: "📖", label: "Community Wiki",   desc: "Sharepoint page with resources" },
      { icon: "📋", label: "Sign-Up Sheet",    desc: "Join via form or registration link" },
      { icon: "📬", label: "Mailing List",     desc: "Optional updates & announcements" },
    ] as ch, i}
      <Transition entry="slide-up" delay={0.2 + i * 0.1}>
        <div class="bg-slate-800 rounded-xl p-5 border-t-4 border-cyan-500 flex items-center gap-4 h-full">
          <span class="text-3xl">{ch.icon}</span>
          <div>
            <p class="text-white font-bold">{ch.label}</p>
            <p class="text-slate-400 text-sm">{ch.desc}</p>
          </div>
        </div>
      </Transition>
    {/each}
  </div>

</Slide>


<!-- Slide 8: Call To Action -->
<Slide class="h-full flex overflow-hidden">

  <!-- Left red panel -->
  <div class="bg-red-600 flex flex-col justify-center px-12 flex-1">
    <Transition entry="slide-up" delay={0.1}>
      <p class="text-6xl font-black text-white leading-tight mb-8">
        Your Chance<br/>to Grow
      </p>
    </Transition>
    <Transition entry="slide-up" delay={0.3}>
      <ul class="space-y-4 text-xl text-red-100">
        {#each [
          "Join the Community",
          "Volunteer to Speak or Demo",
          "Share This With Your Team",
          "Let's Build Something Amazing Together",
        ] as cta, i}
          <li class="flex gap-3 items-start">
            <span class="text-white font-black mt-0.5">→</span>
            <span>{cta}</span>
          </li>
        {/each}
      </ul>
    </Transition>
  </div>

  <!-- Right dark panel -->
  <Transition entry="fade" delay={0.4}>
    <div class="w-64 bg-slate-900 flex flex-col items-center justify-center gap-2">
      <p class="text-4xl font-black text-white text-center leading-tight">
        Angular<br/>Dev<br/>Community
      </p>
      <div class="w-12 h-1 bg-red-500 rounded mt-4"></div>
    </div>
  </Transition>

</Slide>
<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">2 / {totalSlides}</div>

	<Transition entry="fade">
		<p class="text-4xl font-bold text-cyan-400 mb-8">This Is Your Go-To Space For</p>
	</Transition>

	<Transition entry="slide-up" delay={0.2} duration={0.5}>
		<Code
			lang="ts"
			theme="poimandres"
			code={`🧠 Questions & Discussions
🎤 Presentations
💡 Sharing Resources And Best Practices
Post Your Queries Using the #Question Tag, and Share Anything Cool You're Building!

What’s In It For You?
• Sharpen Your Angular Skills or any tech stack that you want to work on
• Get Feedback On Your Code
• Share Your Own Knowledge And Get Visibility
• Access To Curated Tools, Components, And Docs
• Connect With Other Angular Devs
• Opportunities For Collaboration And Growth`}
			options={{
				duration: 800,
				stagger: 0.35,
			}}
		/>
	</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">3 / {totalSlides}</div>

	<Transition entry="scale" duration={0.6}>
		<p class="text-5xl font-bold text-cyan-400 mb-12">Plan</p>
	</Transition>

	<Transition entry="slide-up" delay={0.2} duration={0.5} class="highlight-line">
		<Code
			bind:this={planCode}
			lang="ts"
			theme="poimandres"
			code={`✅ Created A Central Communication Channel
✅ Created A Shared Document Hub (Knowledge Base)
✅ Created A Submission Process For Questions Or Talks

Its your turn to contribute!
✅ Host Monthly Meetups Or Learn New Things
✅ Encourage Contributions
✅ Use Git For Code Sharing`}
			options={{
				duration: 800,
				stagger: 0.35,
			}}
		/>
	</Transition>

	<Action
		actions={[
			async () => {
				await planCode.selectLines`1`
			},
			async () => {
				await planCode.selectLines`2`
			},
			async () => {
				await planCode.selectLines`*`
			}
		]}
	/>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">4 / {totalSlides}</div>

	<Transition entry="scale" duration={0.5}>
		<p class="text-6xl font-black text-cyan-400">
			Communication Channel
		</p>
	</Transition>

	<Transition entry="fade" delay={0.3} duration={0.5}>
		<p class="text-4xl mt-12 text-white text-left">
			<span class="block mb-3">✅ Choose The Best Platform Your Community Already Uses</span>
			<span class="block mb-3">✅ Create A Channel Like #Community-Name</span>
			<span class="block mb-3">✅ Add A Welcome Message + Pinned Community Guide</span>
			<span class="block mb-3 font-bold text-cyan-300">✅ Add Tags: #Question, #Tip, #Need-Help, #Resources</span>
		</p>
	</Transition>

	<Transition entry="slide-up" delay={0.6} duration={0.4}>
		<div class="mt-8 text-2xl font-mono text-cyan-200">
			#techstack-Name
			<div class="ml-4 text-lg">├── #Questions</div>
			<div class="ml-4 text-lg">├── #Resources</div>
			<div class="ml-4 text-lg">├── #Showcase</div>
			<div class="ml-4 text-lg">├── #Help-Wanted</div>
			<div class="ml-4 text-lg">└── #Meetups</div>
		</div>
	</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">5 / {totalSlides}</div>

	<Transition entry="scale">
		<p class="text-5xl font-bold text-cyan-300">
			Shared Document Hub (Knowledge Base)
		</p>
	</Transition>

	<Transition entry="slide-up" delay={0.2}>

		<Code
			bind:this={guidesCode}
			lang="ts"
			theme="poimandres"
			code={`📘 Guides: Setup, State Management, Testing, Best Practices
🎥 Recordings: Past Talks Or Demos
💡 Tips & Tricks: Tech stack Quirks, Dev Tools, Shortcuts
🚀 Starter Projects: Seed Repos Or Reusable Components

For Docs: Github Wiki For Code
✅ Organize By: (Suggestion Folder Name)`}
			options={{
				duration: 600,
				stagger: 0.25,
			}}
		/>

	</Transition>

	<Action
		actions={[
			async () => {
				await guidesCode.selectLines`1-4`
			},
			async () => {
				await guidesCode.selectLines`6`
			},
			async () => {
				await guidesCode.selectLines`*`
			}
		]}
	/>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">6 / {totalSlides}</div>

	<Transition entry="scale" duration={0.5}>
		<p class="text-4xl font-bold text-cyan-400 mb-6">
			Submission Process
		</p>
	</Transition>

	<Transition entry="slide-up" delay={0.2} duration={0.5}>
		<Code
			bind:this={submissionCode}
			lang="ts"
			theme="poimandres"
			code={`📋 Form (Google/Microsoft/Typeform):
   • Title
   • Question/Issue
   • Code Snippet (Optional)
   • Suggested Solution (Optional)

📌 Template (Pinned Post):
   🧠 Question Title:
   🧩 Problem:
   🔍 Tried This:
   ❓ Looking For:`}
			options={{
				duration: 600,
				stagger: 0.25,
			}}
		/>
	</Transition>

	<Action
		actions={[
			async () => {
				await submissionCode.selectLines`1-5`
			},
			async () => {
				await submissionCode.selectLines`7-12`
			},
			async () => {
				await submissionCode.selectLines`*`
			}
		]}
	/>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">7 / {totalSlides}</div>

	<Transition entry="scale" duration={0.6}>
		<p class="text-6xl font-bold text-cyan-400 mb-8">
			Monthly Meetups
		</p>
	</Transition>

	<Transition entry="fade" delay={0.3} duration={0.5}>
		<p class="text-4xl text-cyan-300 mb-10">Learn New Things Together</p>
	</Transition>

	<Transition entry="slide-up" delay={0.6} duration={0.4}>
		<div class="text-2xl text-white text-left space-y-3 max-w-3xl">
			<p class="text-3xl font-bold text-cyan-300 mb-6">📅 Structure:</p>
			<p><span class="text-cyan-300">•</span> Monthly: 30-45 Min Session</p>
			<p><span class="text-cyan-300">•</span> 1 Or 2 Guest Presenters</p>
			<p><span class="text-cyan-300">•</span> Interactive Q&A</p>
			<p><span class="text-cyan-300">•</span> Open Floor For Demos</p>
		</div>
	</Transition>

	<Transition entry="fade" delay={0.9} duration={0.4}>
		<div class="mt-8 text-2xl text-left max-w-3xl">
			<p class="font-bold text-cyan-300 mb-4">🔧 Tools Used:</p>
			<p class="text-cyan-200">✨ Google Meet / Zoom</p>
			<p class="text-cyan-200">✨ Calendar Invites</p>
			<p class="text-cyan-200">✨ Recorded & Archived</p>
		</div>
	</Transition>

</Slide>

<Slide class="h-full flex flex-col items-center justify-center relative">
	<div class="absolute top-4 right-6 text-2xl font-bold text-cyan-400">8 / {totalSlides}</div>

	<Transition entry="scale" duration={0.6}>
		<p class="text-7xl font-bold text-cyan-400 drop-shadow-lg">
			Ready To Build Together?
		</p>
	</Transition>

	<Transition entry="fade" delay={0.3} duration={0.5}>
		<p class="text-4xl mt-8 text-cyan-300">
			Join the neweraofcoding Community Today!
		</p>
	</Transition>

	<Transition entry="slide-up" delay={0.6} duration={0.5}>
		<div class="mt-12 text-3xl text-center space-y-4">
			<p class="text-cyan-200">🚀 Start Contributing Now</p>
			<p class="text-cyan-200">💡 Share Your Knowledge</p>
			<p class="text-cyan-200">🤝 Grow With The Community</p>
		</div>
	</Transition>

	<Transition entry="fade" delay={1.0} duration={0.5}>
		<div class="mt-12 text-2xl">
			<p class="text-cyan-300 font-semibold">Let's code, learn, and grow together! 🎯</p>
		</div>
	</Transition>

</Slide>
</Presentation>

<style>

</style>

<pre>
  s1-
Let’s Start With Fresh Mindset 
I Am Angular Gde 
I Am Passionate About Contributing To The Angular Community And Helping Developers Adopt Modern Best Practices With The Framework. Over The Years, I’ve Focused On Building Real-World Applications Using Angular’s Latest Features Such As Signals, Zoneless Architecture, And Modern Control Flow. Through My Writing, Open-Source Contributions, And Sharing Practical Lessons On Platforms Like Github, Substack, And Developer Communities, I Aim To Make Angular More Approachable And Exciting For Developers At All Levels. I Am Open To Amplify These Efforts, Collaborate With Other Experts, And Contribute Back To The Ecosystem In A More Impactful Way — Through Speaking, Mentoring, And Creating High-Quality Educational Content. My Motivation Is Not Only To Deepen My Own Expertise But Also To Inspire Others, Bridge Gaps In Developer Understanding, And Help Shape The Future Of Angular By Bringing Real-World Feedback And Insights Back To The Community. I Am Open For Your Suggestion Do Join The Community Lets Make An Impact. Open For All Kind Of Feedbacks

S2
A Place To Ask Questions, Share Doubts, And Solve any tech stack Related Issues
A Platform To Present Talks, Showcase Cool Things, Or Demo Projects
A Knowledge Hub For Reusable Patterns, Best Practices, Tools, Etc.
Encourage Continuous Learning And Peer Support
Empowering Developers, Sharing Knowledge, Building Together

S3
Let's Learn And Grow Together 🚀

S4
Encourage Contributions
Recognize Frequent Contributors
Highlight Helpful Q&A
Gamify With A Leaderboard Or Badges
Create A “Mentor Of The Month” Or “Angular Hero” Board

S5
Use Git For Code Sharing
Set Up An Github Repo Or Gitlab Group:
/Angular-Snippets
/Shared-Components
/Code-Challenges
/Sandbox-Projects
Everyone can contribute reusable code and solutions.

S6
Why We’re Here
• Foster Collaboration Around Angular
• Share Best Practices And Lessons Learned
• Support Personal And Team Growth

Why Angular?
• Scalable And Enterprise-Ready
• Supported By Google
• Strong Tooling And Opinionated Framework For Consistency

Community Goals
• Build A Network Of Angular Developers
• Encourage Learning Via Peer Sessions And Code Reviews
• Enable Cross-Team Knowledge Sharing
• Create Reusable Patterns And Shared Components
Angular Certification Pathway
Angular Quiz Fridays (Small 3-Question Quizzes Weekly)
Invite External Speakers (Angular Gdes, Community Leaders)

What You Can Expect
• Regular Meetups (Monthly Or Bi-Weekly)
• Lightning Talks, Demos, And Q&A Sessions
• Code Clinics And Peer Mentorship
• Angular Tips, Tools, And Productivity Boosts


Who Should Join?
• Frontend Engineers Working With Angular
• Teams Using Or Migrating To Angular
• Developers Interested In Learning Angular
• Tech Leads Driving Ui Consistency


S7
First Event Agenda
• Welcome & Introduction
• Short Angular Talk/Demo
• Open Discussion: Challenges & Opportunities
• Feedback And Ideas For Next Sessions


How To Stay Connected
• Slack/Discord Channel (E.G., #Angular-Dev)
• Community Wiki Or Sharepoint Page
• Sign-Up Sheet Or Form
• Optional Mailing List

S8
Chance to grow:
• Join The Community
• Volunteer To Speak Or Demo
• Share This With Your Team
• Let’s Build Something Amazing Together

Monday Angular Tips

Wednesday Code Snippet

Friday Angular Architecture

Sunday Career / Developer Growth
</pre>