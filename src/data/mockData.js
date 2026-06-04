export const mockBlogs = [
  {
    id: 1,
    title: "The Future of Web Development: Next-Gen Frameworks and Beyond",
    shortDesc: "Explore how compiler-driven frameworks and AI coding assistants are reshaping the landscape of modern frontend engineering.",
    content: `
      <p>The landscape of web development is changing faster than ever. As we push the boundaries of what is possible inside the browser, the tools, frameworks, and methodologies we rely on are undergoing a massive evolution. In this article, we'll deep-dive into the trends that are redefining frontend development, focusing on the rise of compile-time optimizations, zero-bundle-size solutions, and the integration of artificial intelligence in our daily workflow.</p>
      
      <h3>The Rise of Compile-Time Optimizations</h3>
      <p>For years, frontend frameworks focused heavily on run-time reactivity. We shipped heavy virtual DOM diffing engines directly to the browser. Today, the pendulum is swinging towards compile-time optimizations. Frameworks are shifting the heavy lifting from the client's device to the build step. By doing so, they eliminate the framework runtime footprint, delivering pure, reactive, and highly optimized vanilla JavaScript to the user.</p>
      
      <blockquote>"The best code is no code, and the fastest runtime is no runtime at all."</blockquote>
      
      <h3>Zero-KB JavaScript & Server Component Evolution</h3>
      <p>With the maturation of React Server Components (RSC) and server-driven modern architectures, we are witnessing a paradigm shift. We can now construct interactive, dynamic user interfaces while keeping the client-side bundle size incredibly lean. Dynamic server side rendering combined with intelligent component streaming ensures that users with slow mobile devices get blazing fast initial loads and highly responsive interfaces without downloading megabytes of script files.</p>
      
      <h3>AI-Powered Engineering Pipelines</h3>
      <p>We are no longer just writing code manually; we are orchestrating it. AI pair programmers and agentic systems are taking care of boilerplates, structural setups, and unit testing, freeing developers to focus on architecture, product design, and pixel-perfect user experiences. Rather than replacing engineers, AI is serving as a cognitive amplifier, enabling developers to build full-scale features in hours instead of days.</p>
      
      <h3>Conclusion</h3>
      <p>To stay competitive in this new era, frontend developers must adopt a hybrid mindset: leverage server-side strengths, optimize build-time steps, and embrace AI as a collaborative partner. The web of tomorrow is lightweight, intelligent, and incredibly fast.</p>
    `,
    author: {
      name: "Sophia Carter",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      role: "Lead Frontend Architect",
      bio: "Sophia is a web architect, developer advocate, and tech enthusiast who loves building highly scalable UI components and writing about cutting-edge technologies."
    },
    date: "May 25, 2026",
    readTime: "6 min read",
    category: "Technology",
    tags: ["WebDev", "React", "AI", "Frameworks"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    featured: true,
    trending: false
  },
  {
    id: 2,
    title: "Mastering React State: Redux, Zustand, or Signals?",
    shortDesc: "An honest comparison of state management options in 2026. Find the perfect fit for your application scale.",
    content: `
      <p>State management in React has historically been one of the most debated topics. From simple Prop Drilling to Redux, Context API, MobX, and now modern atomic and signal-based solutions—the choices are overwhelming. How do you choose the right tool for the job? In this detailed breakdown, we compare standard Redux, light-weight Zustand, and reactive Signals.</p>
      
      <h3>Redux Toolkit: The Enterprise Titan</h3>
      <p>Redux is often criticized for its boilerplate, but with Redux Toolkit (RTK), it remains a powerful solution for large-scale enterprise applications. It enforces clear patterns, provides incredible DevTools, and handles massive, nested global state trees with ease. If you have multiple distributed teams working on the same codebase, the rigid structure of Redux is a superpower, not a burden.</p>
      
      <h3>Zustand: The Modern Darling</h3>
      <p>Zustand has taken the React ecosystem by storm. It is simple, tiny (less than 2KB), and doesn't require wrapping your entire app in context providers. You define a custom hook, declare your state and actions, and use it directly. Its API is intuitive, select-based rendering is automatic, and it avoids unnecessary renders beautifully.</p>
      
      <h3>Signals: The Granular Reactivity Revolution</h3>
      <p>Signals (popularized by SolidJS and now integrated into Preact, Angular, and Qwik) are making their way into standard React ecosystems. Signals represent a fundamentally different approach: instead of re-rendering components when state changes, signals update the DOM directly at a granular level. It bypasses React's virtual DOM re-renders for maximum performance on highly dynamic pages.</p>
      
      <h3>The Verdict</h3>
      <p>For simple projects, stick to standard React Context and custom hooks. For fast-growing medium apps where simplicity and developer experience are key, choose <strong>Zustand</strong>. For massive enterprise ecosystems requiring strict structure and middleware, <strong>Redux Toolkit</strong> remains king.</p>
    `,
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      role: "Senior React Engineer",
      bio: "Marcus is an open-source contributor, React core fanatic, and enjoys benchmarking state systems over cold cold brew coffee."
    },
    date: "May 20, 2026",
    readTime: "5 min read",
    category: "Programming",
    tags: ["React", "StateManagement", "Zustand", "Redux"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    featured: false,
    trending: true
  },
  {
    id: 3,
    title: "AI Agents: Moving from Chatbots to Autonomous Software Workers",
    shortDesc: "Understand the structural shift from basic conversational Large Language Models to multi-agent task execution networks.",
    content: `
      <p>We are transitioning from the age of 'conversational AI' to the era of 'agentic AI'. While standard chatbots react to your queries line-by-line, AI agents are designed to execute long-term multi-step goals autonomously. They can reason, schedule, utilize external tools, read databases, edit files, and self-correct when errors arise.</p>
      
      <h3>What Defines an Agent?</h3>
      <p>An AI Agent is characterized by its ability to work independently within predefined environments. Instead of simple prompt-response cycles, an agent uses a loop of: **Perceive -> Reason -> Act -> Learn**. Equipped with APIs, terminals, and memory storage, they analyze goals, formulate plans, execute steps using tools, and evaluate their own work against the prompt requirements.</p>
      
      <h3>Multi-Agent Orchestration</h3>
      <p>The true power of modern agentic systems lies in multi-agent orchestration. By creating specialized agents—such as a Product Manager agent, a Developer agent, a Quality Assurance agent, and a DevOps agent—and letting them interact in a simulated corporate environment, we can automate end-to-end software development lifecycles with minimal human oversight.</p>
      
      <h3>The Safety and Alignment Challenges</h3>
      <p>As agents gain more autonomy, ensuring safety becomes the number one priority. Sandbox environments, precise permission structures (like asking user confirmations before running terminal commands or edits), and robust boundary limits are essential safeguards that prevent loops, resource exhausts, or unintended behaviors.</p>
    `,
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
      role: "AI Research Scientist",
      bio: "Elena researches agentic workflows, LLM cognitive modeling, and multi-agent synergy systems. She speaks regularly at top AI research conferences."
    },
    date: "May 18, 2026",
    readTime: "8 min read",
    category: "AI",
    tags: ["AI", "Agents", "LLMs", "Automation"],
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800",
    featured: false,
    trending: true
  },
  {
    id: 4,
    title: "Chasing Sunsets in the Heart of Patagonia",
    shortDesc: "A breathtaking visual guide and travel log detailing an adventurous backpacking trip through South America's most rugged paths.",
    content: `
      <p>Patagonia is a land of extremes. Swept by constant heavy winds, surrounded by towering granite peaks, colossal glaciers, and turquoise alpine lakes, it stands as one of the ultimate wildernesses on Earth. In this article, I will share the visual logs, packing tips, and route details from my 10-day trek along the famous W-Trek in Torres del Paine.</p>
      
      <h3>The Magic of Torres del Paine</h3>
      <p>Hiking in Patagonia is a deeply humbling experience. The weather shifts in a heartbeat—you can experience warm sunshine, torrential rain, heavy snow, and howling winds all within a single hour. But when the storm clears, and the first rays of morning sun strike the red granite towers, the physical exhaustion melts away, replaced by pure awe.</p>
      
      <h3>Essential Gear for Extreme Hiking</h3>
      <p>If you're planning a trip, cutting weight is essential, but cutting quality is dangerous. Investing in a three-layer premium waterproof shell, double-wall windproof tent, and modular dry-bags can make the difference between a life-changing adventure and an emergency rescue. Always carry a reliable offline GPS tracking app, as cellular signals are nonexistent in the deep valleys.</p>
      
      <h3>Preserving the Wild</h3>
      <p>With its growing popularity, Patagonia faces ecological threats. Adhering strictly to **Leave No Trace** principles is not optional—it is a responsibility. Camp only in designated sites, carry out all waste, and treat this majestic, fragile ecosystem with the deep respect it deserves.</p>
    `,
    author: {
      name: "Liam O'Connor",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      role: "Adventure Photographer & Writer",
      bio: "Liam is an award-winning landscape photographer who lives out of a custom camper van and has explored over 50 countries."
    },
    date: "May 12, 2026",
    readTime: "7 min read",
    category: "Travel",
    tags: ["Patagonia", "Travel", "Adventure", "Backpacking"],
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false,
    trending: false
  },
  {
    id: 5,
    title: "The Art of Sourdough: Science, Patience, and Perfect Crusts",
    shortDesc: "Unlocking the chemistry behind wild yeast, fermentation hydration, and baking techniques for the ultimate artisanal loaf.",
    content: `
      <p>Baking sourdough is more than cooking; it's a living partnership with wild microorganisms. Unlike commercial yeast that offers rapid, uniform rises, sourdough utilizes a complex ecosystem of wild yeast and lactobacilli. This guide breaks down the science of hydration, folding, and heat mapping to elevate your home baking game.</p>
      
      <h3>The Magic of Starter Hydration</h3>
      <p>Your starter is the soul of your loaf. Maintaining a reliable feeding schedule is critical, but understanding fermentation temperature is the real secret. A warmer room favors lactic acid bacteria, yielding a milder, creamier taste, while cooler temperatures encourage acetic acid production, creating that signature sharp, tangy sourdough bite.</p>
      
      <h3>The Stretch and Fold Technique</h3>
      <p>Forget violent kneading. Modern artisanal sourdough relies on gentle, timed stretches and folds during bulk fermentation. This slow manipulation builds a robust gluten network without popping the precious pockets of trapped CO2, leading to a light, open, and beautiful interior crumb structure.</p>
      
      <h3>Conquering the Oven Spring</h3>
      <p>To get a deep crust, high oven spring, and a dramatic 'ear', steam is your best friend. Professional bakeries use commercial injection, but home bakers can achieve spectacular results using preheated heavy cast-iron Dutch ovens. The sealed pot traps the moisture evaporating from the wet dough, keeping the surface soft and expandable during the initial critical 20 minutes of baking.</p>
    `,
    author: {
      name: "Maria Rossi",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
      role: "Artisanal Baker & Culinary Instructor",
      bio: "Maria traded a corporate finance career for flour-dusted aprons. She teaches baking masterclasses and runs an micro-bakery in Florence."
    },
    date: "May 08, 2026",
    readTime: "5 min read",
    category: "Food",
    tags: ["Sourdough", "Baking", "FoodScience", "Artisanal"],
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800",
    featured: false,
    trending: false
  },
  {
    id: 6,
    title: "Designing a Minimalist Mindset in a Digital Noise Era",
    shortDesc: "Practical methods to declutter your workspace, structure focus blocks, and design a life around intentional focus.",
    content: `
      <p>We are bombarded by notifications, infinite scrolls, and algorithmic distractions. In this hyper-connected landscape, our attention has become the ultimate commodity. Designing a minimalist lifestyle is not just about owning fewer possessions; it's about curating your digital and mental inputs to preserve cognitive bandwidth for things that truly matter.</p>
      
      <h3>Digital Decluttering 101</h3>
      <p>The average smartphone user checks their device over 100 times a day. To break this dependency loop, start with a radical digital audit. Delete apps that don't serve a functional purpose, disable all non-human push notifications, and designate your home screen as a utility-only zone (no infinite feeds allowed).</p>
      
      <h3>The Power of Deep Work Zones</h3>
      <p>Multitasking is a myth. Every time you switch tasks, cognitive residue clings to your attention, drastically reducing your intellectual throughput. Establish strict deep work boundaries: structure 90-minute blocks of uninterrupted focus, put your phone in another room, and let coworkers know you are offline. You will achieve more in three deep hours than in eight distracted ones.</p>
      
      <h3>Intentional Living and Mindful Design</h3>
      <p>Minimalism is not about lack; it is about abundance. By removing physical, digital, and social clutter, you create space for creative pursuits, meaningful relationships, and mental peace. Align your schedule with your personal core values, and confidently say 'no' to opportunities that do not feed your primary life goals.</p>
    `,
    author: {
      name: "Oliver Gray",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      role: "Mindfulness Coach & Author",
      bio: "Oliver writes about productivity, workspace ergonomics, and intentional living. He hosts the 'Minimalist Focus' podcast."
    },
    date: "May 02, 2026",
    readTime: "4 min read",
    category: "Lifestyle",
    tags: ["Minimalism", "Lifestyle", "Productivity", "Mindfulness"],
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800",
    featured: false,
    trending: true
  }
];

export const mockCategories = [
  { name: "All", count: mockBlogs.length, icon: "bi-grid" },
  { name: "Technology", count: mockBlogs.filter(b => b.category === "Technology").length, icon: "bi-cpu" },
  { name: "Programming", count: mockBlogs.filter(b => b.category === "Programming").length, icon: "bi-code-slash" },
  { name: "AI", count: mockBlogs.filter(b => b.category === "AI").length, icon: "bi-robot" },
  { name: "Travel", count: mockBlogs.filter(b => b.category === "Travel").length, icon: "bi-compass" },
  { name: "Food", count: mockBlogs.filter(b => b.category === "Food").length, icon: "bi-egg-fried" },
  { name: "Lifestyle", count: mockBlogs.filter(b => b.category === "Lifestyle").length, icon: "bi-activity" }
];
