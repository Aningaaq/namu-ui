import Link from "next/link";

import { BrandSwitcher } from "@/components/gallery/brand-switcher";
import { componentNav } from "@/components/gallery/nav";
import { ThemeToggle } from "@/components/gallery/theme-toggle";

export default function GalleryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col bg-background-wash">
      <header className="sticky top-0 z-40 flex h-[60px] items-center gap-2 bg-background-wash/80 px-4 backdrop-blur-md md:gap-4 md:px-6">
        <Link href="/" className="shrink-0 text-t5 font-bold whitespace-nowrap">
          namu<span className="text-primary">-ui</span>
        </Link>
        <nav
          aria-label="컴포넌트"
          className="flex min-w-0 grow items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_calc(100%-20px),transparent)]"
        >
          {componentNav.map((item) => (
            <Link
              key={item.slug}
              href={`/components/${item.slug}`}
              className="shrink-0 rounded-sm px-2.5 py-1 text-t7 font-medium text-muted-foreground transition-colors duration-100 hover:text-foreground active:bg-press"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <BrandSwitcher />
        <ThemeToggle />
      </header>
      <main className="mx-auto flex w-full max-w-3xl grow flex-col gap-4 px-4 py-6 md:px-6">
        {children}
      </main>
      <footer className="px-4 py-8 text-t7 text-muted-foreground md:px-6">
        namu-ui — Korean-first design system. Pretendard(OFL) ·
        lucide(ISC) · shadcn(MIT) 기반.
      </footer>
    </div>
  );
}
