"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Beranda', path: '/', icon: 'home' },
    { name: 'Eksplorasi', path: '/explore', icon: 'explore' },
    { name: 'Pesanan', path: '/bookings', icon: 'confirmation_number' },
    { name: 'Profil', path: '/profile', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 rounded-t-[1.5rem] bg-[#f8f9fa]/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-[0px_-12px_32px_rgba(25,28,29,0.06)] md:hidden">
      <div className="flex justify-around items-center px-4 pt-3 pb-6 max-w-screen-xl mx-auto">
        {navItems.map((item) => {
          // Simplistic active check
          const isActive = pathname === item.path || (pathname !== '/' && item.path !== '/' && pathname?.startsWith(item.path));

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex flex-col items-center justify-center relative active:scale-90 duration-200 ${
                isActive
                  ? "text-[#451ebb] dark:text-[#5d3fd3] after:content-[''] after:absolute after:-bottom-1 after:w-1 after:h-1 after:bg-[#451ebb] after:rounded-full"
                  : "text-[#484554] dark:text-gray-400 opacity-60 hover:text-[#451ebb] transition-colors"
              }`}
            >
              <span
                className="material-symbols-outlined mb-1"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="font-['Inter'] text-[10px] uppercase tracking-[0.05em] font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
