import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, StepForward, SkipForward, RotateCcw, Copy, Check } from 'lucide-react';
import { PATTERNS, PatternId } from '../data/curriculum';

export function Step8LoopBridgeSandbox() {
  const [nVal, setNVal] = useState(5);
  const [selectedRow, setSelectedRow] = useState(3);

  const safeRow = Math.min(selectedRow, nVal);
  const leadingSpaces = nVal - safeRow;
  const bodyCols = 2 * safeRow - 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Anatomy of a Centered Pyramid Row</h3>
          <p className="text-sm text-slate-600">
            Select row <code className="font-mono">i</code> and total height <code className="font-mono">N</code> to see how Lecture 2 expressions compute spaces and stars.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <label className="text-xs text-slate-600 flex items-center gap-2">
            <span>Rows N: <strong className="font-mono text-slate-900 tabular-nums">{nVal}</strong></span>
            <input
              type="range"
              min={2}
              max={8}
              value={nVal}
              onChange={(e) => setNVal(Number(e.target.value))}
              className="w-24 accent-sky-600"
              aria-label="Number of rows N"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500">Click any row i to inspect its loop bounds</div>
          <div className="bg-slate-900 rounded-lg p-4 space-y-1.5 font-mono text-sm">
            {Array.from({ length: nVal }, (_, idx) => {
              const i = idx + 1;
              const sp = nVal - i;
              const cols = 2 * i - 1;
              const isSelected = i === safeRow;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedRow(i)}
                  className={`w-full flex items-center gap-3 px-2.5 py-1 rounded text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-sky-900/70 ring-1 ring-sky-400' : 'hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xs text-slate-400 w-10 shrink-0 tabular-nums">i={i}</span>
                  <span className="tracking-[0.2em]">
                    <span className="text-slate-500">{'·'.repeat(sp)}</span>
                    {Array.from({ length: cols }, (_, cIdx) => {
                      const j = cIdx + 1;
                      const isStar = i === nVal || j === 1 || j === cols;
                      return (
                        <span key={j} className={isStar ? 'text-amber-300 font-bold' : 'text-slate-600'}>
                          {isStar ? '*' : '·'}
                        </span>
                      );
                    })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Outer Row (i)</div>
              <div className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">{safeRow} / {nVal}</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Spaces (N - i)</div>
              <div className="mt-1 font-mono text-lg font-semibold text-sky-700 tabular-nums">{leadingSpaces}</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <div className="text-xs text-slate-500">Width (2*i - 1)</div>
              <div className="mt-1 font-mono text-lg font-semibold text-emerald-700 tabular-nums">{bodyCols}</div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
            <div className="font-semibold text-slate-900">Row {safeRow} Breakdown</div>
            <p className="text-xs text-slate-600">
              1. First inner loop runs <code className="font-mono text-slate-900">j = 1 .. {leadingSpaces}</code> and prints{' '}
              <strong className="font-mono">{leadingSpaces}</strong> space{leadingSpaces === 1 ? '' : 's'}.
            </p>
            <p className="text-xs text-slate-600">
              2. Second inner loop runs <code className="font-mono text-slate-900">j = 1 .. {bodyCols}</code>.
            </p>
            <p className="text-xs text-slate-600">
              3. Condition <code className="font-mono text-slate-900">i == {nVal} || j == 1 || j == {bodyCols}</code>{' '}
              prints{' '}
              {safeRow === nVal
                ? `stars on ALL ${bodyCols} columns because i == N.`
                : bodyCols === 1
                  ? 'a single star at j == 1.'
                  : `stars at j == 1 and j == ${bodyCols}, and ${bodyCols - 2} hollow interior space(s).`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PatternLabSandboxProps {
  allowedPatternIds?: PatternId[];
  initialPatternId?: PatternId;
}

export function PatternLabSandbox({
  allowedPatternIds,
  initialPatternId = 'p1',
}: PatternLabSandboxProps) {
  const visiblePatterns = useMemo(
    () =>
      allowedPatternIds
        ? PATTERNS.filter((p) => allowedPatternIds.includes(p.id))
        : PATTERNS,
    [allowedPatternIds],
  );

  const [patternId, setPatternId] = useState<PatternId>(initialPatternId);
  const [nVal, setNVal] = useState(5);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDots, setShowDots] = useState(true);
  const [copied, setCopied] = useState(false);

  // Sync patternId if allowedPatternIds changes between steps
  useEffect(() => {
    if (!visiblePatterns.some((p) => p.id === patternId)) {
      setPatternId(visiblePatterns[0].id);
      setStepIndex(0);
      setIsPlaying(false);
    }
  }, [visiblePatterns, patternId]);

  const activePattern = useMemo(
    () => visiblePatterns.find((p) => p.id === patternId) || visiblePatterns[0],
    [visiblePatterns, patternId],
  );

  const trace = useMemo(() => activePattern.buildTrace(nVal), [activePattern, nVal]);
  const totalSteps = trace.steps.length;

  // Default to showing the complete pattern initially? No, let's start at full or step 1?
  // Starting with full pattern visible until user clicks Reset/Step, OR starting at full and letting user step?
  // Wait: starting at full pattern immediately shows the visual output on load, and clicking "Step 1" / "Reset" / "Play" lets them watch it build cell by cell! Let's initialize to totalSteps when switching N or pattern? Actually, starting at step 1 or totalSteps? Let's keep a clear state: when first loaded, show complete pattern (`stepIndex = totalSteps`) with a clear "Replay Step-by-Step" / "Reset to Step 0" + "Step Cell" / "Step Row" controls! Even better: let's check what happens if someone clicks Play at totalSteps -> it restarts from 0 and plays!
  useEffect(() => {
    setStepIndex(trace.steps.length);
    setIsPlaying(false);
  }, [trace]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= totalSteps) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev + 1 >= totalSteps) {
          setIsPlaying(false);
          return totalSteps;
        }
        return prev + 1;
      });
    }, 95);
    return () => window.clearInterval(timer);
  }, [isPlaying, stepIndex, totalSteps]);

  const currentStep = stepIndex > 0 ? trace.steps[Math.min(stepIndex - 1, totalSteps - 1)] : null;

  const gridRows = useMemo(() => {
    const rows: { char: '*' | ' '; phase: 'space' | 'body'; active: boolean }[][] = Array.from(
      { length: trace.rowCount },
      () => [],
    );
    const limit = Math.min(stepIndex, totalSteps);
    for (let k = 0; k < limit; k++) {
      const s = trace.steps[k];
      rows[s.rowIdx].push({
        char: s.char,
        phase: s.phase,
        active: k === limit - 1 && stepIndex < totalSteps,
      });
    }
    return rows;
  }, [trace, stepIndex, totalSteps]);

  const rawTextOutput = useMemo(() => {
    return gridRows.map((row) => row.map((c) => c.char).join('')).join('\n');
  }, [gridRows]);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (stepIndex >= totalSteps) {
        setStepIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleStepCell = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev >= totalSteps ? 1 : prev + 1));
  };

  const handleStepRow = () => {
    setIsPlaying(false);
    if (stepIndex >= totalSteps) {
      // Jump to end of row 0
      const firstRowEnd = trace.steps.findIndex((s) => s.rowIdx > 0);
      setStepIndex(firstRowEnd === -1 ? totalSteps : firstRowEnd);
      return;
    }
    const curRow = trace.steps[stepIndex].rowIdx;
    const nextRowIdx = trace.steps.findIndex((s, idx) => idx > stepIndex && s.rowIdx > curRow);
    setStepIndex(nextRowIdx === -1 ? totalSteps : nextRowIdx);
  };

  const handleCopyCode = () => {
    const fullProgram = `#include <stdio.h>\n\nint main(void) {\n    int N = ${nVal}, i, j;\n${activePattern.cCode.map((l) => `    ${l}`).join('\n')}\n    return 0;\n}`;
    navigator.clipboard?.writeText(fullProgram);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Pattern Selector & N Slider */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {visiblePatterns.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPatternId(p.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePattern.id === p.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p.number}. {p.shortName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2.5 text-xs text-slate-700">
            <span className="whitespace-nowrap">
              Input N: <strong className="font-mono text-slate-900 tabular-nums">{nVal}</strong>
            </span>
            <input
              type="range"
              min={activePattern.id === 'p5' ? 3 : 2}
              max={8}
              value={nVal}
              onChange={(e) => setNVal(Number(e.target.value))}
              className="w-24 accent-sky-600"
              aria-label="Pattern size N"
            />
          </label>
          <button
            type="button"
            onClick={() => setShowDots((d) => !d)}
            className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-white text-slate-700 hover:border-slate-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showDots ? 'Hide Space Dots (·)' : 'Show Space Dots (·)'}
          </button>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="px-3.5 py-1.5 text-xs font-medium bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : stepIndex >= totalSteps ? 'Animate' : 'Play'}
          </button>
          <button
            type="button"
            onClick={handleStepCell}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md hover:border-slate-300 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" /> Step Cell
          </button>
          <button
            type="button"
            onClick={handleStepRow}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md hover:border-slate-300 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" /> Step Row
          </button>
          <button
            type="button"
            onClick={() => { setIsPlaying(false); setStepIndex(totalSteps); }}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md hover:border-slate-300 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Complete
          </button>
          <button
            type="button"
            onClick={() => { setIsPlaying(false); setStepIndex(0); }}
            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-600 rounded-md hover:border-slate-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear
          </button>
        </div>
        <div className="text-xs font-mono text-slate-500 tabular-nums">
          Step {stepIndex} / {totalSteps} chars
        </div>
      </div>

      {/* Main Stage: Pattern Canvas + C Code Line Highlighter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Pattern Output Grid */}
        <div className="lg:col-span-6 bg-slate-900 text-slate-100 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2 mb-3">
              <span className="font-medium text-slate-200">{activePattern.name}</span>
              <span className="font-mono tabular-nums">
                {trace.rowCount} rows × {trace.gridWidth} cols
              </span>
            </div>

            <div className="font-mono text-base leading-relaxed min-h-[210px] overflow-x-auto">
              {stepIndex === 0 ? (
                <div className="text-xs text-slate-400 py-8 text-center">
                  Press Animate, Step Cell, or Step Row to trace printf() execution.
                </div>
              ) : (
                gridRows.map((row, rIdx) => (
                  <div key={rIdx} className="flex items-center gap-2 whitespace-pre">
                    <span className="text-[11px] text-slate-500 w-6 text-right select-none tabular-nums">
                      {rIdx + 1}
                    </span>
                    <div className="tracking-[0.22em]">
                      {row.map((cell, cIdx) => (
                        <span
                          key={cIdx}
                          className={
                            cell.active
                              ? 'bg-sky-500 text-white rounded px-0.5 font-bold'
                              : cell.char === '*'
                                ? 'text-amber-300 font-semibold'
                                : showDots
                                  ? cell.phase === 'space'
                                    ? 'text-sky-400/50'
                                    : 'text-slate-600'
                                  : 'text-transparent'
                          }
                        >
                          {cell.char === '*' ? '*' : showDots ? '·' : ' '}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>
              <span className="text-amber-300 font-mono">*</span> Star ·{' '}
              <span className="text-sky-400/70 font-mono">·</span> Leading space ·{' '}
              <span className="text-slate-500 font-mono">·</span> Inner space
            </span>
            <span className="font-mono tabular-nums">N = {nVal}</span>
          </div>
        </div>

        {/* C Code & Live Variable State */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 flex-1">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2 mb-2.5">
              <span>C Loop Implementation</span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy C'}
              </button>
            </div>
            <pre className="font-mono text-xs leading-6 overflow-x-auto">
              {activePattern.cCode.map((line, idx) => {
                const isActive =
                  currentStep && stepIndex < totalSteps && currentStep.codeLine === idx;
                return (
                  <div
                    key={idx}
                    className={`px-2 rounded ${
                      isActive ? 'bg-sky-600/35 text-white font-semibold' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-slate-600 select-none mr-3 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {line}
                  </div>
                );
              })}
            </pre>
          </div>

          {/* Live Variable Inspector */}
          <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900">Live Loop Trace</span>
              {currentStep ? (
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span className="text-slate-700">i = <strong>{currentStep.iVal}</strong></span>
                  <span className="text-slate-700">j = <strong>{currentStep.jVal}</strong></span>
                  <span className="text-slate-700">{currentStep.widthExpr} = <strong>{currentStep.widthVal}</strong></span>
                </div>
              ) : (
                <span className="font-mono text-slate-400">Ready to start</span>
              )}
            </div>
            <p className="text-xs text-slate-600">
              {currentStep
                ? stepIndex >= totalSteps
                  ? `Completed all ${trace.rowCount} rows for N = ${nVal}. Click Animate or Step Cell to replay from row 1.`
                  : currentStep.note
                : `Click Animate or Step Cell to watch row 1 begin.`}
            </p>
            {currentStep && stepIndex < totalSteps && (
              <div className="text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                Eval: {currentStep.conditionText} =&gt;{' '}
                <span className={currentStep.conditionPassed ? 'text-emerald-700 font-semibold' : 'text-slate-700 font-semibold'}>
                  {currentStep.char === '*' ? "TRUE (print '*')" : "FALSE (print ' ')"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Exact Terminal Output Preview */}
      {rawTextOutput && (
        <div className="border-t border-slate-200 pt-3 flex items-start justify-between gap-4">
          <div className="text-xs text-slate-500 shrink-0 pt-1">Exact stdout (without guide dots):</div>
          <pre className="flex-1 bg-white border border-slate-200 rounded-md px-3.5 py-2 font-mono text-xs text-slate-900 leading-5 overflow-x-auto">
            {rawTextOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
