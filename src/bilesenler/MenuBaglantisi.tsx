"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Bulunulan sayfayı (ve onun altındaki sayfaları) işaretleyen menü bağlantısı. `bilgi`: üzerine gelince çıkan satır. */
export default function MenuBaglantisi({
  adres,
  className,
  bilgi,
  children,
}: {
  adres: string;
  className?: string;
  bilgi?: string;
  children: ReactNode;
}) {
  const yol = usePathname();
  const etkin = yol === adres || yol.startsWith(`${adres}/`);
  return (
    <Link href={adres} aria-current={etkin ? "page" : undefined} className={className} data-bilgi={bilgi}>
      {children}
    </Link>
  );
}
