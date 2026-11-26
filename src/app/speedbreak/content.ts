export const pillars = [
  { id: "cars", label: "The cars", name: "Cars.", tail: "Make it yours", title: "Your ride. Your signature.", description: "Tune the performance. Change the look. Build a car that feels like you.", columns: "2.5fr 1fr 1fr", rows: "2.7fr 1fr 1fr" },
  { id: "story", label: "The story", name: "Story.", tail: "Beneath the surface", title: "Every street has a story.", description: "Earn your place in Blackwater’s underground and uncover the corruption beneath its streets.", columns: "1fr 2.5fr 1fr", rows: "1fr 2.7fr 1fr" },
  { id: "world", label: "The world", name: "World.", tail: "This is Blackwater", title: "A place worth getting lost in.", description: "Step into Blackwater, an open world where car culture meets a gritty crime story.", columns: "1fr 1fr 2.5fr", rows: "1fr 1fr 2.7fr" },
] as const;

export const galleryImages = [
  { src: "/media/speedbreak/studio-front-quarter.webp", title: "Front quarter.", width: 1440, height: 804, alt: "Studio artwork: a dark car’s front wheel and curved bodywork under cool studio lighting." },
  { src: "/media/speedbreak/studio-body-light.webp", title: "Body & light.", width: 1440, height: 804, alt: "Studio artwork: light tracing a dark car’s rear window and vented bodywork." },
  { src: "/media/speedbreak/studio-wheel-detail.webp", title: "Wheel detail.", width: 1440, height: 611, alt: "Studio artwork: a close view of a dark car’s wheel and side bodywork." },
] as const;

export const gameSystems = [
  { label: "Behind the wheel", title: "Find your line.", description: "Easy to get into, with room to master. Accessible driving meets simulation-inspired depth, rewarding you as you get a feel for your car." },
  { label: "In the garage", title: "Make it yours.", description: "A car is more than a way to get around. Bring your own style to Blackwater with performance tuning and visual customization." },
  { label: "In the underground", title: "Earn your place.", description: "Take on races and missions, earn rewards, and open up new opportunities in Blackwater’s underground." },
] as const;

export const developmentSteps = [
  { label: "Now", title: "Building Blackwater.", description: "We’re bringing the cars, the world, and the story together at Hydrogen Studios." },
  { label: "Next", title: "Your first drive.", description: "An alpha demo is on the way. Watch the studio channels for news as we get it ready." },
  { label: "Beyond", title: "More from the underground.", description: "Follow along for a closer look at Speedbreak as development continues." },
] as const;

export const gameQuestions = [
  { question: "Can I play Speedbreak yet?", answer: "Not just yet. We’re working toward an alpha demo. Come back here for the download when it’s ready, and follow the studio channels for updates." },
  { question: "Which platforms will it support?", answer: "We haven’t announced platforms or system requirements yet. We’ll share those details here when we’re ready." },
  { question: "What can I do with my car?", answer: "Building and tuning your ride is at the heart of Speedbreak. We’re designing for performance tuning and visual customization. We’ll have more to show of the cars and parts as development moves forward." },
  { question: "What about accessibility and driving controls?", answer: "We’re aiming for driving that’s approachable and has depth. Details on accessibility options, driving assists, and supported controllers are still to come." },
] as const;
