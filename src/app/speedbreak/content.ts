export const pillars = [
  { id: "drive", label: "The drive", name: "Drive.", tail: "Find your line", title: "Accessible, with depth.", description: "An approachable driving experience with simulation-inspired depth.", status: "Development direction · Alpha scope unannounced", columns: "2.5fr 1fr 1fr", rows: "2.7fr 1fr 1fr" },
  { id: "build", label: "The garage", name: "Build.", tail: "Make it yours", title: "Your ride, your expression.", description: "Performance tuning and visual customization are part of the design direction.", status: "Development direction · Cars & parts unannounced", columns: "1fr 2.5fr 1fr", rows: "1fr 2.7fr 1fr" },
  { id: "world", label: "The world", name: "Uncover.", tail: "Beneath the streets", title: "Corruption beneath the streets.", description: "Earn your place in Blackwater’s underground. Uncover what lies beneath.", status: "The public premise", columns: "1fr 1fr 2.5fr", rows: "1fr 1fr 2.7fr" },
] as const;

export const galleryImages = [
  { src: "/media/speedbreak/studio-front-quarter.webp", title: "Front quarter.", width: 1440, height: 804, alt: "Studio artwork: a dark car’s front wheel and curved bodywork under cool studio lighting." },
  { src: "/media/speedbreak/studio-body-light.webp", title: "Body & light.", width: 1440, height: 804, alt: "Studio artwork: light tracing a dark car’s rear window and vented bodywork." },
  { src: "/media/speedbreak/studio-wheel-detail.webp", title: "Wheel detail.", width: 1440, height: 611, alt: "Studio artwork: a close view of a dark car’s wheel and side bodywork." },
] as const;

export const gameSystems = [
  { label: "Behind the wheel", title: "Find your line.", description: "The driving direction is accessible, with simulation-inspired depth. An approachable experience with room to develop your feel for the car." },
  { label: "In the garage", title: "Make it yours.", description: "Performance tuning and visual customization are part of the design direction. Build a ride that expresses your place in car culture." },
  { label: "In the underground", title: "Earn your place.", description: "Races and missions are intended to earn rewards and unlock opportunities, bringing the driving and progression together." },
] as const;

export const developmentSteps = [
  { label: "Now", title: "Making Speedbreak.", description: "The game is in development at Hydrogen Studios." },
  { label: "Next", title: "Alpha demo.", description: "Coming soon. A public download, date, and confirmed alpha feature list have not been announced." },
  { label: "Beyond", title: "The road ahead.", description: "Further milestones, platforms, and release timing will be shared when confirmed." },
] as const;

export const gameQuestions = [
  { question: "Can I play Speedbreak yet?", answer: "Not yet. An alpha demo is coming soon. A public download, release date, and confirmed alpha content list have not been announced." },
  { question: "Which platforms will it support?", answer: "Platforms and system requirements are unannounced. Confirmed platform and release information will be added here when available." },
  { question: "What cars and customization are confirmed?", answer: "The public pitch includes building and tuning your ride. The design direction includes performance tuning and visual customization, but specific cars, licensing, parts, and alpha options have not been announced." },
  { question: "What about accessibility and driving controls?", answer: "A game accessibility feature list, input device support, and specific driving assists have not been confirmed. Concrete options will be shared when verified." },
] as const;
