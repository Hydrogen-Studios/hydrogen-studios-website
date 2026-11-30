import Image from "next/image";

export default function OctaneLogo({ className = "", preload = false }: { className?: string; preload?: boolean }) {
  return <Image src="/logos/octane-logo-primary.svg" alt="OCTANE Vehicle Physics" width={960.113} height={222.767} className={`h-auto w-full ${className}`} preload={preload} />;
}
