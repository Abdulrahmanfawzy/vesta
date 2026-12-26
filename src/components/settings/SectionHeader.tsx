import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";

type Props = { title: string; href: string; open?: boolean };

export default function SectionHeader({ title, href, open }: Props) {
  return (
    <Link href={href} className="flex w-full items-center justify-between border-b border-border py-4 text-left">
      {title}
      {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
    </Link>
  );
}