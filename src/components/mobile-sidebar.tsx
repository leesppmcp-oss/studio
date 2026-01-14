import Link from 'next/link';
import { Menu } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';
import { Icons } from './icons';
import { NavMenu } from './nav-menu';
import { Separator } from './ui/separator';

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="p-6">
          <div className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <Link href="/" className="block">
              <h1 className="text-2xl font-headline font-bold text-foreground">
                StyleSage
              </h1>
            </Link>
          </div>
        </SheetHeader>
        <Separator />
        <div className="mt-4">
          <NavMenu />
        </div>
      </SheetContent>
    </Sheet>
  );
}
