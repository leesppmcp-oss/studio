import Link from 'next/link';
import { Icons } from './icons';
import { NavMenu } from './nav-menu';
import { Separator } from './ui/separator';

export function DesktopSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 z-50 border-r bg-card/80 backdrop-blur-sm">
      <div className="p-6 flex items-center gap-2">
        <Icons.logo className="h-8 w-8 text-primary" />
        <Link href="/" className="block">
          <h1 className="text-2xl font-headline font-bold text-foreground">
            StyleSage
          </h1>
        </Link>
      </div>
      <Separator />
      <div className="flex-1 mt-4">
        <NavMenu />
      </div>
      <div className="p-4">
        {/* Placeholder for user avatar or settings */}
      </div>
    </aside>
  );
}
