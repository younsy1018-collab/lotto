import React, { useState } from 'react';
import { LottoBall } from './LottoBall';
import { Pin, Slash, RotateCcw, Info, AlertTriangle } from 'lucide-react';

export function NumberSelector({ 
  fixedNumbers, 
  setFixedNumbers, 
  exclusionNumbers, 
  setExclusionNumbers,
  frequencies = {}
}) {
  // Mode: 'fix' | 'exclude'
  const [activeMode, setActiveMode] = useState('fix');
  const [errorMsg, setErrorMsg] = useState('');

  const showWarning = (msg) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(''), 3000);
  };

  const handleBallClick = (num) => {
    if (activeMode === 'fix') {
      // Toggle fixed
      if (fixedNumbers.includes(num)) {
        setFixedNumbers(fixedNumbers.filter(n => n !== num));
      } else {
        if (exclusionNumbers.includes(num)) {
          showWarning(`${num}번은 이미 제외 번호로 지정되어 있습니다.`);
          return;
        }
        if (fixedNumbers.length >= 5) {
          showWarning('고정 번호는 최대 5개까지만 지정 가능합니다.');
          return;
        }
        setFixedNumbers([...fixedNumbers, num].sort((a, b) => a - b));
      }
    } else if (activeMode === 'exclude') {
      // Toggle exclusion
      if (exclusionNumbers.includes(num)) {
        setExclusionNumbers(exclusionNumbers.filter(n => n !== num));
      } else {
        if (fixedNumbers.includes(num)) {
          showWarning(`${num}번은 이미 고정 번호로 지정되어 있습니다.`);
          return;
        }
        if (exclusionNumbers.length >= 10) {
          showWarning('제외 번호는 최대 10개까지만 지정 가능합니다.');
          return;
        }
        setExclusionNumbers([...exclusionNumbers, num].sort((a, b) => a - b));
      }
    }
  };

  const handleResetFixed = () => setFixedNumbers([]);
  const handleResetExcluded = () => setExclusionNumbers([]);
  const handleResetAll = () => {
    setFixedNumbers([]);
    setExclusionNumbers([]);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-slate-700 shadow-xl">
      {/* Header & Mode Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-700">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <span className="text-2xl">🎯</span> 고정 및 제외 번호 설정
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            원하는 모드를 선택한 후 1~45 공을 클릭하여 설정하세요.
          </p>
        </div>

        {/* Mode Selector Buttons */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => setActiveMode('fix')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeMode === 'fix'
                ? 'bg-amber-500 text-slate-950 shadow-md scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Pin className="w-3.5 h-3.5" />
            고정 번호 ({fixedNumbers.length}/5)
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('exclude')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeMode === 'exclude'
                ? 'bg-rose-500 text-white shadow-md scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Slash className="w-3.5 h-3.5" />
            제외 번호 ({exclusionNumbers.length}/10)
          </button>
        </div>
      </div>

      {/* Warning Message Toast */}
      {errorMsg && (
        <div className="mt-3 flex items-center gap-2 p-2.5 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs font-medium animate-fadeIn">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Status Summary */}
      <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Fixed numbers summary */}
        <div className="bg-slate-900/60 rounded-xl p-3 border border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-amber-400 shrink-0 flex items-center gap-1">
              <Pin className="w-3 h-3" /> 고정:
            </span>
            {fixedNumbers.length === 0 ? (
              <span className="text-xs text-slate-500">선택 없음 (최대 5개)</span>
            ) : (
              <div className="flex items-center gap-1.5">
                {fixedNumbers.map(num => (
                  <LottoBall key={`fix-${num}`} number={num} size="sm" isFixed={true} />
                ))}
              </div>
            )}
          </div>
          {fixedNumbers.length > 0 && (
            <button
              onClick={handleResetFixed}
              className="text-[11px] text-slate-400 hover:text-rose-400 transition ml-2 shrink-0"
              title="고정 번호 초기화"
            >
              초기화
            </button>
          )}
        </div>

        {/* Excluded numbers summary */}
        <div className="bg-slate-900/60 rounded-xl p-3 border border-rose-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-rose-400 shrink-0 flex items-center gap-1">
              <Slash className="w-3 h-3" /> 제외:
            </span>
            {exclusionNumbers.length === 0 ? (
              <span className="text-xs text-slate-500">선택 없음 (최대 10개)</span>
            ) : (
              <div className="flex items-center gap-1.5">
                {exclusionNumbers.map(num => (
                  <LottoBall key={`ex-${num}`} number={num} size="sm" isExcluded={true} />
                ))}
              </div>
            )}
          </div>
          {exclusionNumbers.length > 0 && (
            <button
              onClick={handleResetExcluded}
              className="text-[11px] text-slate-400 hover:text-rose-400 transition ml-2 shrink-0"
              title="제외 번호 초기화"
            >
              초기화
            </button>
          )}
        </div>
      </div>

      {/* 1 ~ 45 Lotto Ball Selector Grid */}
      <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800">
        <div className="grid grid-cols-5 sm:grid-cols-9 gap-2.5 justify-items-center">
          {Array.from({ length: 45 }, (_, i) => i + 1).map(num => {
            const isFixed = fixedNumbers.includes(num);
            const isExcluded = exclusionNumbers.includes(num);
            return (
              <LottoBall
                key={num}
                number={num}
                size="md"
                isFixed={isFixed}
                isExcluded={isExcluded}
                onClick={() => handleBallClick(num)}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom controls & info */}
      <div className="mt-3 flex items-center justify-between text-xs text-slate-400 px-1">
        <div className="flex items-center gap-1">
          <Info className="w-3.5 h-3.5 text-slate-400" />
          <span>현재 선택 모드: <strong className={activeMode === 'fix' ? 'text-amber-400' : 'text-rose-400'}>{activeMode === 'fix' ? '고정 번호 지정' : '제외 번호 지정'}</strong></span>
        </div>
        {(fixedNumbers.length > 0 || exclusionNumbers.length > 0) && (
          <button
            onClick={handleResetAll}
            className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition font-medium"
          >
            <RotateCcw className="w-3 h-3" /> 전체 초기화
          </button>
        )}
      </div>
    </div>
  );
}
