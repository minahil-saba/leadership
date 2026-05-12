'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// ── Inline SVG Icons ────────────────────────────────────────────────────────
function IconClipboardList({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}
function IconClock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
function IconShieldCheck({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
function IconChartBar({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}
function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}
function IconStar({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

// ── Data ────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: IconClipboardList,
    title: '40 Questions',
    desc: 'Carefully crafted behavioural scenarios across 8 leadership dimensions.',
    accent: '#3B82F6',
    bg: '#EFF6FF',
  },
  {
    icon: IconClock,
    title: '5 – 10 Minutes',
    desc: 'Quick enough to fit your schedule, deep enough to matter.',
    accent: '#8B5CF6',
    bg: '#F5F3FF',
  },
  {
    icon: IconShieldCheck,
    title: 'No Right Answers',
    desc: 'Every response is valid. Authentic answers produce the most accurate profile.',
    accent: '#10B981',
    bg: '#ECFDF5',
  },
  {
    icon: IconChartBar,
    title: 'Visual Insights',
    desc: 'Radar charts, bar graphs, and a full breakdown of your dominant style.',
    accent: '#F59E0B',
    bg: '#FFFBEB',
  },
];

const scale = [
  { n: 1, label: 'Strongly Disagree', color: '#EF4444' },
  { n: 2, label: 'Disagree',          color: '#F97316' },
  { n: 3, label: 'Neutral',           color: '#94A3B8' },
  { n: 4, label: 'Agree',             color: '#22C55E' },
  { n: 5, label: 'Strongly Agree',    color: '#10B981' },
];

// ── Component ───────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">

      {/* ── Decorative top strip ── */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-teal-400" />

      {/* ── Nav ── */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between px-6 md:px-12 py-5"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <IconChartBar className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-sm tracking-tight">LeaderMetrics</span>
        </div>
        <Link href="/assessment">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-sm font-semibold text-blue-600 border border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Take the test →
          </motion.button>
        </Link>
      </motion.nav>

      {/* ── Hero ── */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-10 pb-6">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55 }}
          className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold px-4 py-2 rounded-full mb-8 shadow-sm"
        >
          <IconStar className="w-3.5 h-3.5 text-yellow-400" />
          Free · No sign-up required · Instant results
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight max-w-3xl tracking-tight mb-6"
        >
          Discover Your{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 50%, #14B8A6 100%)' }}
          >
            Leadership Style
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10"
        >
          A science-backed behavioural assessment that reveals how you lead —
          and how to lead even better.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 items-center"
        >
          <Link href="/assessment">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 16px 40px rgba(59,130,246,0.35)' }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base shadow-lg transition-shadow"
              style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)' }}
            >
              Start Free Assessment
              <IconArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
          <p className="text-sm text-gray-400">Takes ~7 minutes · 40 questions</p>
        </motion.div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="max-w-5xl mx-auto w-full px-4 md:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.08, duration: 0.55 }}
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.08)' }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-shadow"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: f.bg, color: f.accent }}
              >
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1 text-sm">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Scoring Scale ── */}
      <section className="max-w-3xl mx-auto w-full px-4 md:px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8"
        >
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Response Scale
          </p>
          <div className="flex items-stretch gap-2">
            {scale.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, scaleY: 0.5 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: 0.85 + i * 0.07, duration: 0.4, ease: 'backOut' }}
                className="flex-1 flex flex-col items-center gap-3"
              >
                {/* Pill */}
                <div
                  className="w-full py-3 rounded-xl flex items-center justify-center font-extrabold text-white text-lg shadow-sm"
                  style={{ backgroundColor: s.color }}
                >
                  {s.n}
                </div>
                {/* Label */}
                <p
                  className="text-center text-xs font-medium leading-tight"
                  style={{ color: s.color }}
                >
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Spectrum bar */}
          <div className="mt-6 h-2 rounded-full overflow-hidden" style={{ background: 'linear-gradient(to right, #EF4444, #F97316, #94A3B8, #22C55E, #10B981)' }} />
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-gray-400">Disagree</span>
            <span className="text-xs text-gray-400">Agree</span>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="text-center py-6 text-xs text-gray-400 border-t border-gray-100">
        © {new Date().getFullYear()} LeaderMetrics · Leadership Style Assessment Platform
      </footer>

    </div>
  );
}
