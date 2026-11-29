import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function BackToFlavorLabButton() {
  return (
    <div className="mt-14 text-center">
      <Link
        href="/flavor-lab"
        className="inline-flex items-center gap-3 border border-[#A77B35] px-7 py-4 text-xs uppercase tracking-[0.15em] text-[#2B2622] transition-colors hover:bg-[#A77B35] hover:text-white"
      >
        <ArrowLeft
          size={16}
          className="transition-transform duration-300
          group-hover:-translate-x-1"
        />
        Back to the Flavor Lab
      </Link>
    </div>
  );
}
