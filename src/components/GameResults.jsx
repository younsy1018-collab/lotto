import React, { useState } from 'react';
import { LottoBall } from './LottoBall';
import { Sparkles, Copy, Check, RefreshCw, Dice5 } from 'lucide-react';
import { generateWeightedGame } from '../utils/lottoAlgorithm';

export function GameResults({ 
  games, 
  setGames, 
  onGenerateAll, 
  frequencies, 
  fixedNumbers, 
  exclusionNumbers,
  baseWeight
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = () => {
    if (!games || games.length === 0) return;

    const textToCopy = games.map(g => {
      const numsStr = g.numbers.map(n => String(n).padStart(2, '0')).join(', ');
      return `[게임 ${g.label}] ${numsStr}`;
    }).join('\n');

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error('클립보드 복사 실패:', err);
    });
  };

  const handleRegenerateSingle = (index) => {
    try {
      const newNumbers = generateWeightedGame(frequencies, fixedNumbers, exclusionNumbers, baseWeight);
      const newGames = [...games];
      newGames[index] = {
        ...newGames[index],
        numbers: newNumbers
      };
      setGames(newGames);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-slate-700 shadow-xl">
      {/* Top Header & Copy Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-700">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            가중치 추첨 5게임 결과
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            과거 출현 빈도 가중치와 선택하신 조건이 반영된 5개 로또 세트입니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Copy All Button */}
          <button
            type="button"
            onClick={handleCopyAll}
            disabled={!games || games.length === 0}
            className={`
              flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all
              ${copied 
                ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105' 
                : 'bg-slate-700 hover:bg-slate-600 text-slate-100 shadow'
              }
            `}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? '전체 복사 완료!' : '전체 복사'}
          </button>

          {/* Regenerate All Button */}
          <button
            type="button"
            onClick={onGenerateAll}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-lg shadow-amber-500/20 transition-all transform hover:scale-105 active:scale-95"
          >
            <Dice5 className="w-4 h-4" />
            5게임 자동 추첨
          </button>
        </div>
      </div>

      {/* 5 Game Cards Container */}
      <div className="mt-4 space-y-3">
        {games.map((game, idx) => (
          <div 
            key={game.label}
            className="bg-slate-900/80 hover:bg-slate-900 border border-slate-700/80 hover:border-slate-600 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 transition-all"
          >
            {/* Game Badge */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 font-black text-sm flex items-center justify-center shadow-inner shrink-0">
                {game.label}
              </span>
              <span className="text-xs font-semibold text-slate-400 sm:hidden">
                게임 {game.label}
              </span>
            </div>

            {/* Lotto Balls */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center my-1 sm:my-0">
              {game.numbers.map((num) => (
                <LottoBall 
                  key={`${game.label}-${num}`}
                  number={num}
                  size="md"
                  isFixed={fixedNumbers.includes(num)}
                />
              ))}
            </div>

            {/* Single Game Re-roll Button */}
            <button
              type="button"
              onClick={() => handleRegenerateSingle(idx)}
              className="text-slate-400 hover:text-amber-400 p-2 hover:bg-slate-800 rounded-lg transition shrink-0"
              title="이 게임만 재추첨"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
