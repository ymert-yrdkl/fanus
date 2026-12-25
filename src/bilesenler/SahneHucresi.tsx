import type { ReactNode } from "react";
import Link from "next/link";

/** Sahnenin altındaki şeridin bir hücresi: küçük ad, altında büyük değer */
export default function SahneHucresi({ ad, adres, children }: { ad: string; adres: string; children: ReactNode }) {
  return (
    <li>
      <Link href={adres} className="sahne-hucre">
        <span>{ad}</span>
        {children}
      </Link>
    </li>
  );
}
