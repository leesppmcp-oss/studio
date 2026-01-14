"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Shirt, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const routes = [
  {
    label: 'Style Guide',
    href: '/',
    icon: Home,
  },
  {
    label: 'My Wardrobe',
    href: '/wardrobe',
    icon: Shirt,
  },
  {
    label: 'Visual Search',
    href: '/search',
    icon: Search,
  },
  {
    label: 'My Profile',
    href: '/profile',
    icon: User,
  },
];

export function NavMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col p-4 gap-1">
      {routes.map((route) => (
        <Button
          key={route.href}
          asChild
          variant={pathname === route.href ? 'secondary' : 'ghost'}
          className="justify-start text-base h-11"
        >
          <Link href={route.href}>
            <route.icon className="mr-3 h-5 w-5" />
            {route.label}
          </Link>
        </Button>
      ))}
    </nav>
  );
}
