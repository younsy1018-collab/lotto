import React from 'react';
import { LottoBall, getBallColorInfo } from './LottoBall';
import { Flame, Snowflake, BarChart3, TrendingUp } from 'lucide-react';

export function StatsChart({ 
  stats, 
  drawCount, 
  setDrawCount, 
  loading, 
  onRefresh 
}) {
  if (loading) {
    return (
      <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700 shadow-xl flex items-center justify-center min-h-[300px]">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium">동행복권 최근 당첨 번호 통계 집계 중...</p>
        </div>
      </div>
    );
  }

  if (!stats || !stats.frequencies) {
    return (
      <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700 shadow-xl text-center text-slate-400">
        통계 데이터를 불러올 수 없습니다.
      </div>
    );
  }

  const { frequencies, hotNumbers, coldNumbers, fetchedCount, latestDrwNo } = stats;

  // Find max frequency for percentage calculation
  const maxFreq = Math.max(...Object.values(frequencies), 1);

  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-slate-700 shadow-xl space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-700">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-sky-400" />
            최근 {fetchedCount}회차 출현 빈도 통계
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            제{latestDrwNo - fetchedCount + 1}회 ~ 제{latestDrwNo}회 당첨 데이터를 분석한 Hot/Cold 번호 현황입니다.
          </p>
        </div>

        {/* Round Filter Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">분석 회차:</span>
          {[20, 30, 50].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setDrawCount(count)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                drawCount === count
                  ? 'bg-sky-500 text-slate-950 shadow-md scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {count}회
            </button>
          ))}
        </div>
      </div>

      {/* Hot & Cold Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Hot Numbers */}
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 text-amber-400 text-sm font-bold mb-3">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>Hot Numbers (최다 출현 TOP 5)</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {hotNumbers.map(({ number, frequency }) => (
              <LottoBall
                key={`hot-${number}`}
                number={number}
                size="md"
                count={frequency}
              />
            ))}
          </div>
        </div>

        {/* Cold Numbers */}
        <div className="bg-gradient-to-br from-sky-500/10 to-indigo-500/5 border border-sky-500/30 rounded-xl p-4">
          <div className="flex items-center gap-2 text-sky-400 text-sm font-bold mb-3">
            <Snowflake className="w-4 h-4 text-sky-400" />
            <span>Cold Numbers (최소 출현 TOP 5)</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {coldNumbers.map(({ number, frequency }) => (
              <LottoBall
                key={`cold-${number}`}
                number={number}
                size="md"
                count={frequency}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 1 ~ 45 Number Frequency Visual Grid & Bars */}
      <div>
        <h3 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
          1~45 번호별 상세 출현 빈도 그래프
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
          {Array.from({ length: 45 }, (_, i) => i + 1).map((num) => {
            const freq = frequencies[num] || 0;
            const percentage = Math.round((freq / maxFreq) * 100);
            const colorInfo = getBallColorInfo(num);

            return (
              <div 
                key={`freq-${num}`}
                className="bg-slate-900/60 rounded-xl p-2.5 border border-slate-800 flex items-center gap-3 hover:border-slate-700 transition"
              >
                <LottoBall number={num} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-slate-300">{num}번</span>
                    <span className="font-extrabold text-amber-400">{freq}회</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(percentage, 5)}%`,
                        backgroundColor: colorInfo.bg
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
