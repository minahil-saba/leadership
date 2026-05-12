'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useAssessment } from '@/hooks/useAssessment';
import { calculateScores, getDominantStyle } from '@/lib/scoring';
import { leadershipStyles } from '@/data/leadershipStyles';
import ResultCard from '@/components/ResultCard';
import LeadershipDescription from '@/components/LeadershipDescription';

// ssr: false prevents Recharts ResponsiveContainer from measuring DOM on the server
// which would produce different width/height values than the client, causing hydration errors
const RadarChartComponent = dynamic(() => import('@/components/RadarChartComponent'), { ssr: false });
const BarChartComponent = dynamic(() => import('@/components/BarChartComponent'), { ssr: false });

export default function ResultsPage() {
  const router = useRouter();
  const { answers, resetAssessment, isLoading } = useAssessment();

  const scores = calculateScores(answers);
  const dominantStyleId = getDominantStyle(scores);
  const dominantStyle = leadershipStyles.find(s => s.id === dominantStyleId);
  const dominantScore = dominantStyle ? scores[dominantStyleId as keyof typeof scores] : 0;

  useEffect(() => {
    if (!isLoading && answers.length === 0) {
      router.push('/');
    }
  }, [answers, isLoading, router]);

  const handleRestart = () => {
    resetAssessment();
    router.push('/');
  };

  if (isLoading || answers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full"
        />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Leadership Profile
          </h1>
          <p className="text-lg text-gray-600">Based on your 40-question assessment</p>
        </motion.div>

        {/* Dominant Style Hero */}
        {dominantStyle && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-12"
            style={{
              background: `linear-gradient(135deg, ${dominantStyle.color}20 0%, ${dominantStyle.color}05 100%)`,
              borderColor: dominantStyle.color,
            }}
          >
            <div className="rounded-2xl border-2 p-8 md:p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5, type: 'spring' }}
                className="inline-block mb-6 p-4 rounded-full"
                style={{ backgroundColor: `${dominantStyle.color}20` }}
              >
                <span
                  className="text-5xl font-bold"
                  style={{ color: dominantStyle.color }}
                >
                  🎯
                </span>
              </motion.div>

              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ color: dominantStyle.color }}
              >
                {dominantStyle.name}
              </h2>
              <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
                You scored <span className="font-bold">{dominantScore}</span> out of <span className="font-bold">25</span> points in this leadership category
              </p>
              <div className="flex justify-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-8 py-3 rounded-lg font-semibold text-white"
                  style={{ backgroundColor: dominantStyle.color }}
                >
                  Your Primary Style
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Charts Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
        >
          {/* Radar Chart */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Leadership Profile</h3>
            <RadarChartComponent scores={scores} />
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Score Comparison</h3>
            <BarChartComponent scores={scores} />
          </motion.div>
        </motion.div>

        {/* Score Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">All Leadership Styles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipStyles.map((style) => (
              <motion.div key={style.id} variants={itemVariants}>
                <ResultCard
                  name={style.name}
                  score={scores[style.id as keyof typeof scores]}
                  color={style.color}
                  isDominant={style.id === dominantStyleId}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Description */}
        {dominantStyle && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mb-12"
          >
            <LeadershipDescription style={dominantStyle} />
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <button
            onClick={handleRestart}
            className="px-8 py-4 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all duration-200 active:scale-95"
          >
            Retake Assessment
          </button>
          <Link href="/">
            <button className="px-8 py-4 rounded-lg bg-gray-300 text-gray-900 font-bold hover:bg-gray-400 transition-all duration-200 active:scale-95">
              Return Home
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
