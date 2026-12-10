import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { POP_QUIZZES, PopQuizItem } from '../data/curriculum';

interface PopQuizzesViewProps {
  answers: Record<string, number>;
  onSelectAnswer: (id: string, optionIdx: number) => void;
  onResetQuizzes: () => void;
}

export function PopQuizzesView({
  answers,
  onSelectAnswer,
  onResetQuizzes,
}: PopQuizzesViewProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | PopQuizItem['group']>('all');

  const groups: Array<'all' | PopQuizItem['group']> = [
    'all',
    'Pop Quiz I (Naming)',
    'Pop Quiz II (Literals & Enums)',
    'Pattern Formulas',
  ];

  const filtered = useMemo(
    () =>
      groupFilter === 'all'
        ? POP_QUIZZES
        : POP_QUIZZES.filter((q) => q.group === groupFilter),
    [groupFilter],
  );

  const answeredCount = Object.keys(answers).length;
  const correctCount = POP_QUIZZES.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Lecture 2 & Pattern Pop Quizzes</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Every question from Lecture 2 Pop Quiz I & II plus Pattern Loop checks with step-by-step explanations.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-slate-700 tabular-nums">
            Score: <span className="font-mono font-semibold text-sky-700">{correctCount}</span> / {POP_QUIZZES.length}{' '}
            <span className="text-slate-400">·</span> {answeredCount} answered
          </div>
          <button
            type="button"
            onClick={onResetQuizzes}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md hover:border-slate-300 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Answers
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroupFilter(g)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              groupFilter === g ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {g === 'all' ? 'All Questions' : g}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((q) => {
          const picked = answers[q.id];
          const hasPicked = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs text-slate-500">
                  {q.group}
                </div>
                <div className="bg-slate-900 text-slate-100 rounded-lg px-3.5 py-2.5 font-mono text-sm overflow-x-auto">
                  {q.code}
                </div>
                <p className="text-sm font-medium text-slate-900">{q.question}</p>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const selected = picked === idx;
                  const rightOption = idx === q.correctIndex;
                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300';
                  if (hasPicked) {
                    if (rightOption) {
                      btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium';
                    } else if (selected && !rightOption) {
                      btnStyle = 'bg-rose-50 border-rose-300 text-rose-900';
                    } else {
                      btnStyle = 'bg-white border-slate-200 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, idx)}
                      className={`w-full text-left px-3.5 py-2 rounded-lg border text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                    >
                      <span className="font-mono text-xs sm:text-sm">{opt}</span>
                      {hasPicked && rightOption && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {hasPicked && selected && !rightOption && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}

                {hasPicked && (
                  <div
                    className={`mt-2 p-3 rounded-lg text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50/70 text-emerald-900'
                        : 'bg-amber-50/80 text-amber-950'
                    }`}
                  >
                    <strong className="font-semibold">
                      {isCorrect ? 'Correct · ' : 'Not quite · '}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
