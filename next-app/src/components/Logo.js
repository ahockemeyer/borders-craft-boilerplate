import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = null }) {
  return (
    <Link href="/" className={className}>
      <Image
        src="/logo.svg"
        alt="Site Logo"
        width={218}
        height={40}
        priority="high"
      />
    </Link>
  );
}
