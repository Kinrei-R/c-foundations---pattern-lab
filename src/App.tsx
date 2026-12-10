import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Check,
  XCircle,
} from 'lucide-react';
import { LESSON_STEPS, POP_QUIZZES } from './data/curriculum';
import {
  Step1VariablesSandbox,
  Step2TypesEndianSandbox,
  Step3ConstantsEnumSandbox,
  Step4ArithmeticSandbox,
  Step5LogicShortCircuitSandbox,
  Step6OperatorsLabSandbox,
  Step7ConversionPrecedenceSandbox,
} from './components/LectureSandboxes';
import {
  Step8LoopBridgeSandbox,
  PatternLabSandbox,
} from './components/PatternLab';
import { PopQuizzesView } from './components/PopQuizzesView';

type NavSection = 'curriculum' | 'operators' | 'patterns' | 'quizzes';

const STORAGE_KEY_STEPS = 'c_studio_completed_steps_v1';
const STORAGE_KEY_QUIZ = 'c_studio_quiz_answers_v1';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('curriculum');
  const [currentStepId, setCurrentStepId] = useState<number>(1);
  const [operatorTab, setOperatorTab] = useState<4 | 5 | 6 | 7>(4);

  const [completedSteps, setCompletedSteps] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STEPS);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_QUIZ);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [checkpointPick, setCheckpointPick] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STEPS, JSON.stringify(completedSteps));
    } catch {
      // ignore storage errors
    }
  }, [completedSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(quizAnswers));
    } catch {
      // ignore storage errors
    }
  }, [quizAnswers]);

  const activeStep = useMemo(
    () => LESSON_STEPS.find((s) => s.id === currentStepId) || LESSON_STEPS[0],
    [currentStepId],
  );

  const markStepComplete = (id: number) => {
    setCompletedSteps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSelectCheckpoint = (stepId: number, optionIdx: number, correctIdx: number) => {
    setCheckpointPick((prev) => ({ ...prev, [stepId]: optionIdx }));
    if (optionIdx === correctIdx) {
      markStepComplete(stepId);
    }
  };

  const handlePrimaryHeaderAction = () => {
    if (activeNav !== 'curriculum') {
      setActiveNav('curriculum');
      return;
    }
    markStepComplete(currentStepId);
    if (currentStepId < LESSON_STEPS.length) {
      setCurrentStepId(currentStepId + 1);
    } else {
      setActiveNav('quizzes');
    }
  };

  const renderStepStage = (stepId: number) => {
    switch (stepId) {
      case 1:
        return <Step1VariablesSandbox />;
      case 2:
        return <Step2TypesEndianSandbox />;
      case 3:
        return <Step3ConstantsEnumSandbox />;
      case 4:
        return <Step4ArithmeticSandbox />;
      case 5:
        return <Step5LogicShortCircuitSandbox />;
      case 6:
        return <Step6OperatorsLabSandbox />;
      case 7:
        return <Step7ConversionPrecedenceSandbox />;
      case 8:
        return <Step8LoopBridgeSandbox />;
      case 9:
        return <PatternLabSandbox allowedPatternIds={['p1', 'p2', 'p3']} initialPatternId="p1" />;
      case 10:
        return <PatternLabSandbox allowedPatternIds={['p4', 'p5']} initialPatternId="p4" />;
      default:
        return <Step1VariablesSandbox />;
    }
  };

  const pickedForActive = checkpointPick[activeStep.id];
  const hasPickedActive = pickedForActive !== undefined;
  const activeCheckCorrect = pickedForActive === activeStep.checkpointQuestion.correctIndex;
  const isStepDone = completedSteps.includes(activeStep.id);

  const primaryCtaLabel =
    activeNav !== 'curriculum'
      ? 'Resume Lesson'
      : currentStepId < LESSON_STEPS.length
        ? 'Next Step'
        : 'Take Pop Quiz';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveNav('curriculum')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            C Foundations Studio
          </button>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto" aria-label="Primary navigation">
            {(
              [
                { id: 'curriculum', label: 'Curriculum' },
                { id: 'operators', label: 'Operator Lab' },
                { id: 'patterns', label: 'Pattern Lab' },
                { id: 'quizzes', label: 'Pop Quizzes' },
              ] as const
            ).map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-sky-600 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {primaryCtaLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeNav === 'curriculum' && (
          <>
            {/* Intro & Step-by-Step Progress Rail */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    Lecture 2: Variables &amp; Operators <span aria-hidden="true">·</span> Practice Lab: Star Patterns
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-0.5 text-balance">
                    Step-by-Step C Programming &amp; Pattern Lab
                  </h1>
                </div>
                <div className="text-xs font-medium text-slate-600 tabular-nums">
                  Completed <strong className="font-mono text-slate-900">{completedSteps.length}</strong> / {LESSON_STEPS.length} lessons
                </div>
              </div>

              {/* 10-Step Horizontal Rail */}
              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5">
                {LESSON_STEPS.map((step) => {
                  const isCurrent = step.id === currentStepId;
                  const done = completedSteps.includes(step.id);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setCurrentStepId(step.id)}
                      className={`text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : done
                            ? 'bg-white border-emerald-200 text-slate-800 hover:border-emerald-300'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                        <span className={isCurrent ? 'text-sky-100' : 'text-slate-400'}>
                          {String(step.id).padStart(2, '0')}
                        </span>
                        {done && (
                          <Check
                            className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-emerald-600'}`}
                            aria-label="Completed"
                          />
                        )}
                      </div>
                      <div className="mt-0.5 text-xs font-medium truncate">{step.shortTitle}</div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Two-Zone Sandbox Layout (65% Stage / 35% Concept & Control Deck) */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left / Primary Interactive Stage */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                {renderStepStage(activeStep.id)}
              </div>

              {/* Right / Guided Concept & Checkpoint Deck */}
              <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="space-y-2 border-b border-slate-200 pb-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      Step {activeStep.id} of {LESSON_STEPS.length} <span aria-hidden="true">·</span> {activeStep.sourceRef}
                    </span>
                    {isStepDone && (
                      <span className="font-medium text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900 text-balance">
                    {activeStep.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeStep.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-slate-500">Key Rules</div>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {activeStep.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-snug">
                        <span className="font-mono text-xs text-sky-700 font-semibold mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inline Step Checkpoint */}
                <div className="border-t border-slate-200 pt-4 space-y-3">
                  <div className="text-xs font-semibold text-slate-500">Step Checkpoint</div>
                  <p className="text-sm font-medium text-slate-900">
                    {activeStep.checkpointQuestion.prompt}
                  </p>
                  <div className="space-y-1.5">
                    {activeStep.checkpointQuestion.options.map((opt, idx) => {
                      const isSelected = pickedForActive === idx;
                      const isCorrectOpt = idx === activeStep.checkpointQuestion.correctIndex;
                      let style = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300';
                      if (hasPickedActive) {
                        if (isCorrectOpt) {
                          style = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium';
                        } else if (isSelected) {
                          style = 'bg-rose-50 border-rose-300 text-rose-900';
                        } else {
                          style = 'bg-white border-slate-200 text-slate-400';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            handleSelectCheckpoint(
                              activeStep.id,
                              idx,
                              activeStep.checkpointQuestion.correctIndex,
                            )
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-mono transition-colors flex items-center justify-between gap-2 cursor-pointer ${style}`}
                        >
                          <span>{opt}</span>
                          {hasPickedActive && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {hasPickedActive && isSelected && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {hasPickedActive && (
                    <div
                      className={`p-3 rounded-lg text-xs leading-relaxed ${
                        activeCheckCorrect
                          ? 'bg-emerald-50 text-emerald-900'
                          : 'bg-amber-50 text-amber-950'
                      }`}
                    >
                      <strong className="font-semibold">
                        {activeCheckCorrect ? 'Correct · ' : 'Try again · '}
                      </strong>
                      {activeStep.checkpointQuestion.explanation}
                    </div>
                  )}
                </div>

                {/* Step Footer Navigation */}
                <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={currentStepId === 1}
                    onClick={() => setCurrentStepId((id) => Math.max(1, id - 1))}
                    className="px-3 py-2 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>

                  <button
                    type="button"
                    onClick={() => markStepComplete(activeStep.id)}
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isStepDone ? 'Completed' : 'Mark Complete'}
                  </button>

                  {currentStepId < LESSON_STEPS.length ? (
                    <button
                      type="button"
                      onClick={() => {
                        markStepComplete(activeStep.id);
                        setCurrentStepId((id) => Math.min(LESSON_STEPS.length, id + 1));
                      }}
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Next Step <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        markStepComplete(activeStep.id);
                        setActiveNav('quizzes');
                      }}
                      className="px-3.5 py-2 text-xs font-semibold bg-sky-600 text-white rounded-lg hover:bg-sky-700 flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Final Quiz <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </aside>
            </section>
          </>
        )}

        {activeNav === 'operators' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Lecture 2 Operator &amp; Type Sandboxes</h1>
                <p className="text-sm text-slate-600 mt-0.5">
                  Explore division, modulus, short-circuit logic, prefix/postfix, bitwise grids, and type promotion freely.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 4, label: 'Arithmetic & %' },
                    { id: 5, label: 'Short-Circuit' },
                    { id: 6, label: '++ / Bitwise / ?:' },
                    { id: 7, label: 'Casts & Precedence' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setOperatorTab(t.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      operatorTab === t.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              {renderStepStage(operatorTab)}
            </div>
          </section>
        )}

        {activeNav === 'patterns' && (
          <section className="space-y-5">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Star Pattern Problems Lab (Problems 1–5)</h1>
              <p className="text-sm text-slate-600 mt-0.5">
                Adjust N and step through every nested loop cell-by-cell or row-by-row for all five lab problems.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <PatternLabSandbox initialPatternId="p1" />
            </div>
          </section>
        )}

        {activeNav === 'quizzes' && (
          <section>
            <PopQuizzesView
              answers={quizAnswers}
              onSelectAnswer={(id, optIdx) =>
                setQuizAnswers((prev) => ({ ...prev, [id]: optIdx }))
              }
              onResetQuizzes={() => setQuizAnswers({})}
            />
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            MIT 6.087 Lecture 2 &amp; C Star Pattern Practice Lab <span aria-hidden="true">·</span> Interactive Step-by-Step Companion
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span>Lessons: {completedSteps.length}/{LESSON_STEPS.length}</span>
            <span aria-hidden="true">·</span>
            <span>
              Quizzes: {POP_QUIZZES.filter((q) => quizAnswers[q.id] === q.correctIndex).length}/{POP_QUIZZES.length}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
