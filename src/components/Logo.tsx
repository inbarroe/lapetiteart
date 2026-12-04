import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="block shrink-0" aria-label={`${site.name} – לדף הבית`}>
      <Image src={logo} alt="" width={64} height={64} priority className="h-16 w-16 rounded-full" />
    </Link>
  );
}
