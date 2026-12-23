'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { getMe } from '@/lib/api';

function NavIcon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
    ],
  },
  {
    label: 'Catalog & Content',
    items: [
      { href: '/admin/catalog/library', label: 'Library', icon: 'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm11-2a3 3 0 11-6 0 3 3 0 016 0z' },
      { href: '/admin/catalog/triage', label: 'Triage', icon: 'M11 18a7 7 0 100-14 7 7 0 000 14zm9 2l-4-4' },
      { href: '/admin/catalog/curated', label: 'Curated', icon: 'M5 12l5 5L20 7' },
      { href: '/admin/catalog/flags', label: 'Reports', icon: 'M5 21V4h13l-3 4 3 4H5' },
    ],
  },
  {
    label: 'Game Operations',
    items: [
      { href: '/admin/game/rooms', label: 'Rooms', icon: 'M3 11l9-7 9 7v9H3z' },
      { href: '/admin/game/leaderboard', label: 'Leaderboard', icon: 'M5 21V10M12 21V4M19 21v-7' },
    ],
  },
  {
    label: 'Community',
    items: [
      { href: '/admin/users', label: 'Users', icon: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 4a4 4 0 010 7M22 21a7 7 0 00-5-6.7' },
    ],
  },
  {
    label: 'System & Developer',
    items: [
      { href: '/admin/system/metrics', label: 'Metrics', icon: 'M3 17l6-6 4 4 8-8' },
      { href: '/admin/system/logs', label: 'Logs', icon: 'M5 6h14M5 12h14M5 18h9' },
      { href: '/admin/system/api-tester', label: 'API Tester', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
    ],
  },
];

function Sidebar({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ${
        open ? 'w-64' : 'w-20'
      } hidden md:flex`}
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface) 60%, transparent)',
        backdropFilter: 'blur(24px)',
        borderRight: '1px solid color-mix(in srgb, var(--foreground) 5%, transparent)',
      }}
    >
      <div className="h-16 flex items-center px-6" style={{ borderBottom: '1px solid color-mix(in srgb, var(--foreground) 5%, transparent)' }}>
        <div className={`flex items-center gap-3 ${!open && 'justify-center w-full'}`}>
          <NavIcon d="M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm11-2a3 3 0 11-6 0 3 3 0 016 0z" />
          {open && (
            <span className="font-bold text-sm tracking-wide" style={{ color: 'var(--primary)' }}>
              BlindTest Admin
            </span>
          )}
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 space-y-5 overflow-y-auto">
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            {open && (
              <p className="px-4 mb-1.5 text-[10px] font-extrabold uppercase tracking-widest text-foreground/30">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map(item => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all relative group ${
                      active ? 'text-foreground' : 'text-foreground/40 hover:text-foreground/60'
                    }`}
                    style={active ? { backgroundColor: 'color-mix(in srgb, var(--foreground) 5%, transparent)' } : {}}
                  >
                    {active && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded-xl"
                        style={{ border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="text-base relative z-10"><NavIcon d={item.icon} /></span>
                    {open && <span className="relative z-10 text-xs font-extrabold uppercase tracking-wider">{item.label}</span>}
                    {!open && (
                      <div className="absolute left-full ml-4 px-2 py-1 rounded text-xs text-foreground opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50"
                        style={{ backgroundColor: 'var(--surface)', border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)' }}
                      >
                        {item.label}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4" style={{ borderTop: '1px solid color-mix(in srgb, var(--foreground) 5%, transparent)' }}>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2 rounded-xl transition-colors text-foreground/40 hover:text-foreground cursor-pointer text-xs font-extrabold uppercase tracking-wider"
          style={{ backgroundColor: 'color-mix(in srgb, var(--foreground) 5%, transparent)', border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)' }}
        >
          {open ? '◀ Collapse' : '▶'}
        </button>
      </div>
    </aside>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [loadingUser, setLoadingUser] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('blindtest_token');
    if (!token) {
      router.push('/login');
      return;
    }

    getMe()
      .then(u => {
        if (u.role !== 'admin') {
          router.push('/');
          return;
        }
        setAuthorized(true);
      })
      .catch(() => {
        localStorage.removeItem('blindtest_token');
        router.push('/login');
      })
      .finally(() => {
        setLoadingUser(false);
      });
  }, [router]);

  if (loadingUser) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[var(--primary)]/20 border-t-[var(--primary)] animate-spin" />
          <p className="text-foreground/40 text-sm animate-pulse">Checking credentials...</p>
        </div>
      </div>
    );
  }

  if (!authorized) return null;

  const pageTitles: Record<string, string> = {
    '/admin': 'Overview',
    '/admin/catalog/library': 'Library',
    '/admin/catalog/triage': 'Triage',
    '/admin/catalog/curated': 'Curated',
    '/admin/catalog/flags': 'Reports',
    '/admin/game/rooms': 'Rooms',
    '/admin/game/leaderboard': 'Leaderboard',
    '/admin/users': 'Users',
    '/admin/system/metrics': 'Metrics',
    '/admin/system/logs': 'Logs',
    '/admin/system/api-tester': 'API Tester',
  };

  const currentPage = Object.keys(pageTitles).find(p => {
    if (p === pathname) return true;
    if (pathname.startsWith(p) && p !== '/admin') return true;
    return false;
  }) || '/admin';

  const pageTitle = pageTitles[currentPage] || 'Admin';

  return (
    <div className="flex-1 flex min-h-0" style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className={`flex-1 flex flex-col min-h-0 overflow-hidden ${sidebarOpen ? 'md:pl-64' : 'md:pl-20'} transition-all duration-300 min-w-0`}>
        <header className="h-16 flex items-center justify-between px-6 sticky top-0 z-30"
          style={{ backgroundColor: 'color-mix(in srgb, var(--surface) 40%, transparent)', backdropFilter: 'blur(12px)', borderBottom: '1px solid color-mix(in srgb, var(--foreground) 5%, transparent)' }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg text-foreground/40 cursor-pointer"
              style={{ backgroundColor: 'color-mix(in srgb, var(--foreground) 5%, transparent)', border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)' }}
            >
              ☰
            </button>
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-foreground">
              {pageTitle}
              <span className="text-foreground/30 font-bold ml-1.5">Dashboard</span>
            </h2>
          </div>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider text-foreground/40 hover:text-foreground transition-all cursor-pointer"
            style={{ backgroundColor: 'color-mix(in srgb, var(--foreground) 5%, transparent)', border: '1px solid color-mix(in srgb, var(--foreground) 10%, transparent)' }}
          >
            ← Back
          </button>
        </header>

        {/* Mobile bottom tabs */}
        <div className="flex md:hidden p-2 gap-1 overflow-x-auto scrollbar-none"
          style={{ backgroundColor: 'color-mix(in srgb, var(--surface) 40%, transparent)', backdropFilter: 'blur(12px)', borderBottom: '1px solid color-mix(in srgb, var(--foreground) 5%, transparent)' }}
        >
          {NAV_GROUPS.flatMap(g => g.items).map(item => {
            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  active ? 'text-[var(--background)]' : 'text-foreground/40 hover:text-foreground/60'
                }`}
                style={active ? { backgroundColor: 'var(--primary)' } : {}}
              >
                <span><NavIcon d={item.icon} /></span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <main className="flex-1 overflow-y-auto min-h-0 p-6 md:p-8 max-w-6xl w-full mx-auto space-y-6">
          <div key={pathname}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
