
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { ShieldAlert, LayoutDashboard, Users, BarChart3, LogOut, Menu, X, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        // Simple Demo Admin Check
        if (u.email === "admin@gmail.com") {
          setUser(u);
          setLoading(false);
        } else {
          // Check Firestore
          const docRef = await getDoc(doc(db, "users", u.uid));
          if (docRef.data()?.role === 'admin') {
            setUser(u);
            setLoading(false);
          } else {
            router.push('/dashboard');
          }
        }
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleSignOut = () => {
    signOut(auth).then(() => router.push('/'));
  };

  const navigation = [
    { name: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'All Predictions', href: '/admin/predictions', icon: BarChart3 },
  ];

  if (loading) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 border-r bg-[#1A1F2C] text-white">
        <div className="p-8 h-24 flex items-center border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <ShieldAlert className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">Sentinel Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 ml-2">Navigation</p>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200",
                  active ? "bg-primary text-white shadow-xl shadow-primary/30 scale-[1.02]" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-6 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-white/5" onClick={handleSignOut}>
            <LogOut className="mr-3 h-5 w-5" />
            Log out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-24 bg-white border-b px-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-bold">System Administrator</p>
               <p className="text-xs text-muted-foreground">{user?.email}</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border">
               <Settings className="w-5 h-5 text-slate-500" />
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
