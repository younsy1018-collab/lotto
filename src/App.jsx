import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LottoBall } from './components/LottoBall';
import { NumberSelector } from './components/NumberSelector';
import { GameResults } from './components/GameResults';
import { StatsChart } from './components/StatsChart';
import { generateFiveGames } from './utils/lottoAlgorithm';
import { Trophy, Dices, BarChart2, Sparkles, RefreshCw, Settings2, Info } from 'lucide-react';

export default function App() {
  // State
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [drawCount, setDrawCount] = useState(30);

  // Selection states
  const [fixedNumbers, setFixedNumbers] = useState([]);
  const [exclusionNumbers, setExclusionNumbers] = useState([]);
  const [baseWeight, setBaseWeight] = useState(1);

  // 5 Games state
  const [games, setGames] = useState([]);

  // Active view tab (Mobile responsive toggle if needed, or structured single-page layout)
  const [activeTab, setActiveTab] = useState('generator'); // 'generator' | 'stats'

  // Fetch stats from Express backend proxy
  const fetchStats = async (count = drawCount) => {
    setLoadingStats(true);
    try {
      const res = await axios.get(`/api/lotto/stats?count=${count}`);
      if (res.data && res.data.success) {
        setStats(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch lotto stats:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats(drawCount);
  }, [drawCount]);

  // Initial 5 games generation when stats are loaded
  useEffect(() => {
    if (stats && stats.frequencies) {
      try {
        const initialGames = generateFiveGames(stats.frequencies, fixedNumbers, exclusionNumbers, baseWeight);
        setGames(initialGames);
      } catch (err) {
        console.error('Auto generation error:', err);
      }
    }
  }, [stats]);

  // Generate 5 Games handler
  const handleGenerateAll = () => {
    if (!stats || !stats.frequencies) {
      fetchStats();
      return;
    }
    try {
      const newGames = generateFiveGames(stats.frequencies, fixedNumbers, exclusionNumbers, baseWeight);
      setGames(newGames);
    } catch (err) {
      alert(err.message);
    }
  };

  const latestDraw = stats?.latestDraw;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col">
      {/* Navigation Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/20">
              🎰
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                로또 6/45 <span className="text-amber-400">가중치 번호 추천</span>
              </h1>
              <p className="text-[11px] text-slate-400">동행복권 최근 회차 당첨 통계 기반 무작위 추출기</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('generator')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'generator'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Dices className="w-4 h-4" />
              추첨생성기
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'stats'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              통계차트
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-6 flex-1 w-full space-y-6">
        {/* Latest Draw Summary Banner */}
        {latestDraw ? (
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700/80 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="text-sm font-extrabold text-amber-400">
                    제 {latestDraw.drwNo}회 당첨 번호
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    ({latestDraw.drwNoDate})
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  1등 당첨금: <strong className="text-emerald-400">{latestDraw.firstWinamnt ? `${(latestDraw.firstWinamnt / 100000000).toFixed(1)}억원` : '확인 중'}</strong> ({latestDraw.firstPrzrClrCnt || 0}명)
                </p>
              </div>
            </div>

            {/* Ball Display */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <div className="flex items-center gap-1.5">
                <LottoBall number={latestDraw.drwtNo1} size="md" />
                <LottoBall number={latestDraw.drwtNo2} size="md" />
                <LottoBall number={latestDraw.drwtNo3} size="md" />
                <LottoBall number={latestDraw.drwtNo4} size="md" />
                <LottoBall number={latestDraw.drwtNo5} size="md" />
                <LottoBall number={latestDraw.drwtNo6} size="md" />
              </div>
              <span className="text-slate-500 font-black text-lg px-1">+</span>
              <div className="flex flex-col items-center">
                <LottoBall number={latestDraw.bnusNo} size="md" />
                <span className="text-[10px] text-slate-400 font-bold mt-0.5">보너스</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50 flex items-center justify-between text-xs text-slate-400">
            <span>동행복권 최신 회차 데이터를 불러오는 중...</span>
            <button onClick={() => fetchStats()} className="text-amber-400 hover:underline flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> 새로고침
            </button>
          </div>
        )}

        {/* Tab View 1: Main Generator & Controls */}
        {activeTab === 'generator' && (
          <div className="space-y-6">
            {/* Number Selector (Fixed & Exclusion) */}
            <NumberSelector
              fixedNumbers={fixedNumbers}
              setFixedNumbers={setFixedNumbers}
              exclusionNumbers={exclusionNumbers}
              setExclusionNumbers={setExclusionNumbers}
              frequencies={stats?.frequencies || {}}
            />

            {/* Generated 5 Games */}
            <GameResults
              games={games}
              setGames={setGames}
              onGenerateAll={handleGenerateAll}
              frequencies={stats?.frequencies || {}}
              fixedNumbers={fixedNumbers}
              exclusionNumbers={exclusionNumbers}
              baseWeight={baseWeight}
            />

            {/* Statistics Preview Section */}
            <StatsChart
              stats={stats}
              drawCount={drawCount}
              setDrawCount={setDrawCount}
              loading={loadingStats}
              onRefresh={fetchStats}
            />
          </div>
        )}

        {/* Tab View 2: Stats Only */}
        {activeTab === 'stats' && (
          <StatsChart
            stats={stats}
            drawCount={drawCount}
            setDrawCount={setDrawCount}
            loading={loadingStats}
            onRefresh={fetchStats}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p className="flex items-center justify-center gap-1">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            본 웹 사이트는 동행복권 공식 API 통계 데이터를 활용한 가중치 무작위 추첨기이며, 당첨을 보장하지 않습니다.
          </p>
          <p>© 2026 Lotto 6/45 Weighted Random Sampler. Built with React & Express.</p>
        </div>
      </footer>
    </div>
  );
}
