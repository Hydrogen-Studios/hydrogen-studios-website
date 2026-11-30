import Image from "next/image";

export default function DynaCamLogo({ secondary = false, preload = false }: { secondary?: boolean; preload?: boolean }) {
  return <Image src={`/logos/dynacam-logo-${secondary ? "secondary" : "primary"}.svg`} alt="DynaCam" width={secondary ? 698.817 : 607.97} height={secondary ? 153.2 : 587.35} className="h-auto w-full" preload={preload} />;
}
