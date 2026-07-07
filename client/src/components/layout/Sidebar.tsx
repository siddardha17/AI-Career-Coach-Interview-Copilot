import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Search,
  Briefcase,
  MessageSquare,
  BookOpen,
  Database,
  Settings,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
  Sparkles,
  Shield,
  Zap,
  Trophy,
  Star,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

const navigation = [
  { name: 'Dashboard',      href: '/dashboard',    icon: LayoutDashboard, color: '#00e5ff', glow: 'rgba(0,229,255,0.3)' },
  { name: 'Resumes',        href: '/resumes',       icon: FileText,        color: '#667eea', glow: 'rgba(102,126,234,0.3)', badge: 'NEW' },
  { name: 'ATS Analyzer',   href: '/ats-analyzer',  icon: Search,          color: '#f5576c', glow: 'rgba(245,87,108,0.3)', badge: 'HOT' },
  { name: 'JD Matcher',     href: '/jd-matcher',    icon: Briefcase,       color: '#ff9900', glow: 'rgba(255,153,0,0.3)' },
  { name: 'Mock Interview', href: '/mock-interview', icon: MessageSquare,   color: '#00f2fe', glow: 'rgba(0,242,254,0.3)', badge: 'AI' },
  { name: 'Learning',       href: '/learning',      icon: BookOpen,        color: '#43e97b', glow: 'rgba(67,233,123,0.3)' },
  { name: 'Knowledge Base', href: '/rag',           icon: Database,        color: '#a18cd1', glow: 'rgba(161,140,209,0.3)' },
];

const adminNavigation = [
  { name: 'Admin Panel', href: '/admin', icon: Shield, color: '#ffd700', glow: 'rgba(255,215,0,0.3)' },
];

function getTier(xp: number): { label: string; class: string; icon: string; next: number } {
  if (xp < 200)  return { label: 'Rookie',  class: 'tier-rookie',  icon: '⚡', next: 200  };
  if (xp < 500)  return { label: 'Pro',     class: 'tier-pro',     icon: '💎', next: 500  };
  if (xp < 1000) return { label: 'Elite',   class: 'tier-elite',   icon: '🏆', next: 1000 };
  return             { label: 'Legend',  class: 'tier-legend',  icon: '🔥', next: 9999 };
}

// Simulate XP from user actions for demo
const DEMO_XP = 380;

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isDarkMode, toggleDarkMode, logout, isSidebarCollapsed, toggleSidebar } = useAuthStore();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    try { await api.post('/auth/logout'); } catch { /* noop */ }
    logout();
    navigate('/login');
  };

  const navItems = user?.role === 'admin'
    ? [...navigation, ...adminNavigation]
    : navigation;

  const xp   = DEMO_XP;
  const tier = getTier(xp);
  const xpPct = Math.min(100, Math.round((xp / tier.next) * 100));

  const badgeColors: Record<string, string> = {
    HOT: 'linear-gradient(135deg,#ff4500,#ff007f)',
    NEW: 'linear-gradient(135deg,#00e5ff,#0077ff)',
    AI:  'linear-gradient(135deg,#a18cd1,#b800ff)',
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-hidden">

      {/* ── Logo ── */}
      <div
        className="flex items-center justify-between px-4 py-5"
        style={{ borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="flex items-center gap-3 overflow-hidden min-w-0">
          <div
            className="flex items-center justify-center w-10 h-10 min-w-[40px] rounded-xl animate-gradient relative"
            style={{ background: 'var(--gradient-primary)' }}
          >
            <Sparkles className="w-5 h-5 text-white" />
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-xl animate-ping opacity-20"
              style={{ background: 'var(--gradient-primary)' }} />
          </div>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="whitespace-nowrap overflow-hidden"
              >
                <h1 className="text-lg font-bold gradient-text" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>
                  CareerAI
                </h1>
                <p className="text-[10px] font-medium" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.08em' }}>
                  INTERVIEW COPILOT
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={toggleSidebar}
          className="hidden lg:flex items-center justify-center p-2 rounded-lg transition-colors"
          style={{ color: 'var(--text-tertiary)' }}
          title={isSidebarCollapsed ? 'Expand' : 'Collapse'}
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* ── User XP Card ── */}
      <AnimatePresence>
        {!isSidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mt-4 mb-1 rounded-xl px-3 py-3 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(0,229,255,0.06), rgba(184,0,255,0.06))',
              border: '1px solid rgba(0,229,255,0.15)',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              {/* Avatar */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                style={{ background: 'var(--gradient-primary)' }}
              >
                {user?.name?.charAt(0).toUpperCase() ?? 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                  {user?.name ?? 'Career Seeker'}
                </p>
                <span className={`tier-badge text-[9px] ${tier.class}`}>
                  {tier.icon} {tier.label}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Zap className="w-3 h-3 text-yellow-400" />
                <span className="text-[10px] font-bold text-yellow-400">{xp} XP</span>
              </div>
            </div>

            {/* XP bar */}
            <div className="xp-bar-track">
              <motion.div
                className="xp-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${xpPct}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[9px]" style={{ color: 'var(--text-tertiary)' }}>{xp} / {tier.next} XP to {getTier(tier.next).label}</span>
              <span className="text-[9px] font-bold" style={{ color: 'var(--color-neon-cyan)' }}>{xpPct}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative"
              style={{
                color: isActive ? item.color : 'var(--text-tertiary)',
                background: isActive
                  ? `linear-gradient(135deg, ${item.glow.replace('0.3', '0.12')}, ${item.glow.replace('0.3', '0.05')})`
                  : 'transparent',
                boxShadow: isActive ? `inset 0 0 0 1px ${item.color}33` : 'none',
              }}
              title={isSidebarCollapsed ? item.name : undefined}
            >
              {/* Active left accent bar */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                  style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
                />
              )}

              {/* Icon with glow on hover */}
              <span
                className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200"
                style={{
                  background: isActive ? `${item.color}22` : 'transparent',
                  color: isActive ? item.color : 'var(--text-tertiary)',
                  boxShadow: isActive ? `0 0 10px ${item.glow}` : 'none',
                }}
              >
                <item.icon className="w-4 h-4" />
              </span>

              <AnimatePresence>
                {!isSidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="overflow-hidden whitespace-nowrap flex-1"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Badge pills */}
              {!isSidebarCollapsed && (item as any).badge && (
                <span
                  className="text-[8px] font-black px-1.5 py-0.5 rounded-full text-white shrink-0"
                  style={{ background: badgeColors[(item as any).badge] ?? badgeColors.NEW }}
                >
                  {(item as any).badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Stats mini strip ── */}
      <AnimatePresence>
        {!isSidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mb-3 grid grid-cols-3 gap-1.5"
          >
            {[
              { label: 'Score', value: '87%',  icon: <Trophy className="w-3 h-3" />, color: '#ffd700' },
              { label: 'Streak', value: '12d', icon: <Sparkles className="w-3 h-3" />, color: '#ff6b00' },
              { label: 'Skills', value: '24',  icon: <Star className="w-3 h-3" />, color: '#43e97b' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-2 text-center"
                style={{ background: `${s.color}11`, border: `1px solid ${s.color}28` }}
              >
                <div className="flex justify-center mb-0.5" style={{ color: s.color }}>{s.icon}</div>
                <div className="text-xs font-black" style={{ color: s.color }}>{s.value}</div>
                <div className="text-[9px]" style={{ color: 'var(--text-tertiary)' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom Section ── */}
      <div className="px-2 py-3 space-y-0.5" style={{ borderTop: '1px solid var(--border-color)' }}>
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
          style={{ color: 'var(--text-tertiary)' }}
          title={isSidebarCollapsed ? (isDarkMode ? 'Light Mode' : 'Dark Mode') : undefined}
        >
          <span className="w-8 h-8 flex items-center justify-center rounded-lg group-hover:bg-yellow-400/10 transition-colors" style={{ color: isDarkMode ? '#fbbf24' : '#6366f1' }}>
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </span>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden whitespace-nowrap text-left" style={{ color: 'var(--text-secondary)' }}>
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Settings */}
        <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
          style={{ color: 'var(--text-tertiary)' }}
          title={isSidebarCollapsed ? 'Settings' : undefined}
        >
          <span className="w-8 h-8 flex items-center justify-center rounded-lg group-hover:bg-[rgba(0,229,255,0.08)] transition-colors">
            <Settings className="w-4 h-4" />
          </span>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group"
          title={isSidebarCollapsed ? 'Logout' : undefined}
        >
          <span className="w-8 h-8 flex items-center justify-center rounded-lg group-hover:bg-red-500/10 transition-colors text-red-500/70 group-hover:text-red-500">
            <LogOut className="w-4 h-4" />
          </span>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden whitespace-nowrap text-left text-red-500/70 group-hover:text-red-500">
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl glass-card"
        style={{ color: 'var(--text-primary)' }}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25 }}
            className="lg:hidden fixed left-0 top-0 bottom-0 z-50 w-[280px]"
            style={{ backgroundColor: 'var(--bg-card)', borderRight: '1px solid var(--border-color)' }}
          >
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg"
              style={{ color: 'var(--text-tertiary)' }}
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: isSidebarCollapsed ? 72 : 260 }}
        transition={{ type: 'spring', damping: 25 }}
        className="hidden lg:block fixed left-0 top-0 bottom-0 z-30 overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRight: '1px solid var(--border-color)',
          boxShadow: '4px 0 24px rgba(0,0,0,0.3)',
        }}
      >
        <SidebarContent />
      </motion.aside>
    </>
  );
}
