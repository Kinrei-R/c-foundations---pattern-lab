import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

const C_KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
  'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'int',
  'long', 'register', 'return', 'short', 'signed', 'sizeof', 'static',
  'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while',
]);

/* ---------------- Step 1: Variable Naming & Declarations ---------------- */
export function Step1VariablesSandbox() {
  const [identifier, setIdentifier] = useState('total_count');
  const [altIdentifier, setAltIdentifier] = useState('Total_count');

  const analysis = useMemo(() => {
    const trimmed = identifier.trim();
    const isEmpty = trimmed.length === 0;
    const startsValid = !isEmpty && /^[A-Za-z_]/.test(trimmed);
    const charsValid = !isEmpty && /^[A-Za-z0-9_]+$/.test(trimmed);
    const notKeyword = !isEmpty && !C_KEYWORDS.has(trimmed);
    const isValid = !isEmpty && startsValid && charsValid && notKeyword;

    let reason = 'Valid C identifier.';
    if (isEmpty) reason = 'Enter a variable name to validate.';
    else if (!charsValid) {
      const badChar = trimmed.split('').find((ch) => !/[A-Za-z0-9_]/.test(ch));
      reason = `Illegal character "${badChar}" — only letters, digits, and _ are allowed.`;
    } else if (!startsValid) {
      reason = `Starts with digit "${trimmed[0]}" — identifiers must begin with a letter or _.`;
    } else if (!notKeyword) {
      reason = `"${trimmed}" is a reserved C keyword and cannot be used as a variable name.`;
    }

    return { trimmed, isEmpty, startsValid, charsValid, notKeyword, isValid, reason };
  }, [identifier]);

  const presets = ['money$owed', 'total_count', 'score2', '2ndscore', 'long'];
  const sameNameDifferentCase =
    identifier.trim() !== altIdentifier.trim() &&
    identifier.trim().toLowerCase() === altIdentifier.trim().toLowerCase();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Identifier Rule Validator</h3>
          <p className="text-sm text-slate-600">
            Test any C variable name or click a Pop Quiz I example to inspect compiler rules.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setIdentifier(preset)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                identifier === preset
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-slate-600">Variable declaration preview</span>
            <div className="mt-1.5 flex items-center bg-slate-900 text-slate-100 rounded-lg px-3.5 py-2.5 font-mono text-sm">
              <span className="text-sky-400 mr-2 select-none">int</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                aria-label="Variable identifier"
                className="w-full bg-transparent text-white focus:outline-none"
                placeholder="variable_name"
              />
              <span className="text-slate-400 ml-1 select-none">;</span>
            </div>
          </label>

          <div
            className={`p-3.5 rounded-lg border text-sm flex items-start gap-2.5 ${
              analysis.isValid
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                : 'bg-rose-50/70 border-rose-200 text-rose-900'
            }`}
          >
            {analysis.isValid ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
            )}
            <div>
              <span className="font-semibold">
                {analysis.isValid ? 'VALID IDENTIFIER · ' : 'INVALID IDENTIFIER · '}
              </span>
              <span>{analysis.reason}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
          <div className="text-xs font-semibold text-slate-500">Rule Checklist</div>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-center justify-between">
              <span className="text-slate-700">Starts with letter or underscore</span>
              <span className={`font-mono text-xs font-semibold ${analysis.startsValid ? 'text-emerald-700' : 'text-rose-700'}`}>
                {analysis.startsValid ? 'PASS' : 'FAIL'}
              </span>
            </li>
            <li className="flex items-center justify-between border-t border-slate-100 pt-2">
              <span className="text-slate-700">Only letters, digits, and _</span>
              <span className={`font-mono text-xs font-semibold ${analysis.charsValid ? 'text-emerald-700' : 'text-rose-700'}`}>
                {analysis.charsValid ? 'PASS' : 'FAIL'}
              </span>
            </li>
            <li className="flex items-center justify-between border-t border-slate-100 pt-2">
              <span className="text-slate-700">Not a reserved C keyword</span>
              <span className={`font-mono text-xs font-semibold ${analysis.notKeyword ? 'text-emerald-700' : 'text-rose-700'}`}>
                {analysis.notKeyword ? 'PASS' : 'FAIL'}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-slate-900">Case Sensitivity Check</div>
          <p className="text-xs text-slate-600">
            Compare <code className="font-mono text-slate-900">{identifier || 'x'}</code> against a second variable name:
          </p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={altIdentifier}
            onChange={(e) => setAltIdentifier(e.target.value)}
            aria-label="Second identifier for case comparison"
            className="w-36 px-3 py-1.5 text-sm font-mono bg-white border border-slate-200 rounded-md focus:outline-none focus:border-sky-500"
          />
          <span className="text-xs font-medium text-slate-700">
            {sameNameDifferentCase
              ? 'Distinct variables (case differs)'
              : identifier.trim() === altIdentifier.trim()
                ? 'Same identifier (redeclaration)'
                : 'Distinct names'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 2: Data Types & Endianness ---------------- */
const TYPE_SPECS = [
  { name: 'char', bytes: 1, signedRange: '-128 to 127', unsignedRange: '0 to 255', note: 'Guaranteed smallest addressable unit' },
  { name: 'short', bytes: 2, signedRange: '-32,768 to 32,767', unsignedRange: '0 to 65,535', note: 'At least 16 bits' },
  { name: 'int', bytes: 4, signedRange: '-2,147,483,648 to 2,147,483,647', unsignedRange: '0 to 4,294,967,295', note: 'Natural CPU word (32-bit typical)' },
  { name: 'long', bytes: 8, signedRange: '-9.22×10¹⁸ to +9.22×10¹⁸', unsignedRange: '0 to 1.84×10¹⁹', note: '64-bit on LP64 Linux/macOS' },
  { name: 'float', bytes: 4, signedRange: '±3.4×10³⁸ (~7 digits)', unsignedRange: 'N/A (always signed)', note: 'Single-precision IEEE 754' },
  { name: 'double', bytes: 8, signedRange: '±1.7×10³⁰⁸ (~15 digits)', unsignedRange: 'N/A (always signed)', note: 'Double-precision IEEE 754' },
];

export function Step2TypesEndianSandbox() {
  const [hexInput, setHexInput] = useState('12345678');
  const [showUnsigned, setShowUnsigned] = useState(false);

  const bytes = useMemo(() => {
    const clean = hexInput.replace(/[^0-9a-fA-F]/g, '').padStart(8, '0').slice(0, 8).toUpperCase();
    return [clean.slice(0, 2), clean.slice(2, 4), clean.slice(4, 6), clean.slice(6, 8)];
  }, [hexInput]);

  const bigEndian = bytes;
  const littleEndian = [...bytes].reverse();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Big Endian vs. Little Endian (32-bit Memory)</h3>
          <p className="text-sm text-slate-600">
            See how a 4-byte integer <code className="font-mono text-slate-800">0x{bytes.join('')}</code> maps to addresses <code className="font-mono">0x1000..0x1003</code>.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHexInput('12345678')}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded hover:border-slate-300 bg-white cursor-pointer"
          >
            0x12345678
          </button>
          <button
            type="button"
            onClick={() => setHexInput('4E555849')}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded hover:border-slate-300 bg-white cursor-pointer"
          >
            "NUXI" (0x4E555849)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm">
          <span className="text-slate-600 font-medium">32-bit Hex Value:</span>
          <div className="flex items-center bg-slate-900 text-white rounded-md px-3 py-1.5 font-mono text-sm">
            <span className="text-sky-400 mr-1 select-none">0x</span>
            <input
              type="text"
              maxLength={8}
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
              className="w-24 bg-transparent focus:outline-none uppercase"
              aria-label="32-bit hexadecimal integer"
            />
          </div>
        </label>
        <div className="text-xs text-slate-500 font-mono">
          MSB = 0x{bytes[0]} · LSB = 0x{bytes[3]}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">Big Endian (PowerPC / Network)</span>
            <span className="text-xs text-slate-500">MSB at lowest address</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {bigEndian.map((b, idx) => (
              <div key={idx} className="border border-slate-200 bg-white rounded-lg p-2.5 text-center">
                <div className="text-[11px] font-mono text-slate-400 tabular-nums">0x100{idx}</div>
                <div className="mt-1 text-base font-mono font-semibold text-sky-700 tabular-nums">0x{b}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {idx === 0 ? 'MSB' : idx === 3 ? 'LSB' : `Byte ${idx}`}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">Little Endian (x86 / x86-64)</span>
            <span className="text-xs text-slate-500">LSB at lowest address</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {littleEndian.map((b, idx) => (
              <div key={idx} className="border border-slate-200 bg-white rounded-lg p-2.5 text-center">
                <div className="text-[11px] font-mono text-slate-400 tabular-nums">0x100{idx}</div>
                <div className="mt-1 text-base font-mono font-semibold text-emerald-700 tabular-nums">0x{b}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {idx === 0 ? 'LSB' : idx === 3 ? 'MSB' : `Byte ${idx}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-slate-900">Numeric Data Type Size & Range Comparison</h4>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setShowUnsigned(false)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                !showUnsigned ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Signed
            </button>
            <button
              type="button"
              onClick={() => setShowUnsigned(true)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                showUnsigned ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Unsigned
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Type</th>
                <th className="py-2.5 px-3 font-semibold">Typical Size</th>
                <th className="py-2.5 px-3 font-semibold">{showUnsigned ? 'Unsigned Range' : 'Signed Range'}</th>
                <th className="py-2.5 px-3 font-semibold">Guarantee / Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TYPE_SPECS.map((t) => (
                <tr key={t.name}>
                  <td className="py-2 px-3 font-mono font-semibold text-slate-900">{t.name}</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-700">{t.bytes} B</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-xs text-slate-700">
                    {showUnsigned ? t.unsignedRange : t.signedRange}
                  </td>
                  <td className="py-2 px-3 text-xs text-slate-600">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 3: Constants, Bases & Enums ---------------- */
export function Step3ConstantsEnumSandbox() {
  const [literalText, setLiteralText] = useState('017');
  const [enumL, setEnumL] = useState(3);

  const parsed = useMemo(() => {
    const s = literalText.trim();
    if (/^0[xX][0-9a-fA-F]+$/.test(s)) {
      const val = parseInt(s, 16);
      return { base: 'Hexadecimal (base 16)', decimal: val, valid: true };
    }
    if (/^0[0-7]+$/.test(s)) {
      const val = parseInt(s, 8);
      return { base: 'Octal (base 8 — leading 0!)', decimal: val, valid: true };
    }
    if (/^[+-]?\d+$/.test(s)) {
      const val = parseInt(s, 10);
      return { base: 'Decimal (base 10)', decimal: val, valid: true };
    }
    if (/^'.'$/.test(s)) {
      const code = s.charCodeAt(1);
      return { base: 'Character literal (ASCII)', decimal: code, valid: true };
    }
    return { base: 'Invalid integer/char literal', decimal: NaN, valid: false };
  }, [literalText]);

  const presets = ['017', '12', '0xA', '012', "'A'", '0xFFFF12'];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Literal Base & Constant Inspector</h3>
          <p className="text-sm text-slate-600">
            C interprets leading <code className="font-mono">0</code> as octal and <code className="font-mono">0x</code> as hexadecimal.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setLiteralText(p)}
              className={`px-2.5 py-1 text-xs font-mono rounded-md border cursor-pointer transition-colors ${
                literalText === p
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-3">
          <label className="block">
            <span className="text-xs font-medium text-slate-600">Enter a C integer or char literal</span>
            <input
              type="text"
              value={literalText}
              onChange={(e) => setLiteralText(e.target.value)}
              className="mt-1.5 w-full px-3.5 py-2.5 font-mono text-sm bg-slate-900 text-white rounded-lg focus:outline-none"
            />
          </label>
          {parsed.valid ? (
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Detected Format</span>
                <span className="font-medium text-slate-900">{parsed.base}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-slate-600">Decimal Value</span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">{parsed.decimal}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-slate-600">Hexadecimal</span>
                <span className="font-mono tabular-nums text-slate-800">0x{parsed.decimal.toString(16).toUpperCase()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <span className="text-slate-600">Fits 16-bit short?</span>
                <span className={`font-mono text-xs font-semibold ${parsed.decimal <= 32767 && parsed.decimal >= -32768 ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {parsed.decimal <= 32767 && parsed.decimal >= -32768 ? 'YES (fits 16 bits)' : 'OVERFLOW (>16 bits)'}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
              Try decimal (12), octal (017), hex (0xA), or character ('A').
            </div>
          )}
        </div>

        <div className="space-y-4 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900">Interactive Enumeration Stepper</h4>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setEnumL(3)}
                className={`px-2 py-1 text-xs rounded border cursor-pointer ${enumL === 3 ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200 text-slate-700'}`}
              >
                L = 3
              </button>
              <button
                type="button"
                onClick={() => setEnumL(-3)}
                className={`px-2 py-1 text-xs rounded border cursor-pointer ${enumL === -3 ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-200 text-slate-700'}`}
              >
                L = -3
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 font-mono text-sm">
            enum sz &#123; S = 0, L = {enumL}, XL &#125;;
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Adjust L value: <strong className="font-mono text-slate-900 tabular-nums">{enumL}</strong></span>
              <span>Rule: XL = L + 1</span>
            </div>
            <input
              type="range"
              min={-10}
              max={10}
              value={enumL}
              onChange={(e) => setEnumL(Number(e.target.value))}
              className="w-full accent-sky-600"
              aria-label="Enum L value"
            />
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="border border-slate-200 bg-white rounded-md p-2.5 text-center">
                <div className="text-xs font-mono text-slate-500">S</div>
                <div className="text-base font-mono font-semibold text-slate-900 tabular-nums">0</div>
              </div>
              <div className="border border-slate-200 bg-white rounded-md p-2.5 text-center">
                <div className="text-xs font-mono text-slate-500">L</div>
                <div className="text-base font-mono font-semibold text-slate-900 tabular-nums">{enumL}</div>
              </div>
              <div className="border border-sky-200 bg-sky-50/70 rounded-md p-2.5 text-center">
                <div className="text-xs font-mono text-sky-700">XL (auto)</div>
                <div className="text-base font-mono font-semibold text-sky-900 tabular-nums">{enumL + 1}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 4: Arithmetic, Integer Division & Modulus ---------------- */
export function Step4ArithmeticSandbox() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [aIsFloat, setAIsFloat] = useState(false);
  const [targetIsFloat, setTargetIsFloat] = useState(true);

  const safeB = b === 0 ? 1 : b;
  const rawDivision = aIsFloat ? a / safeB : Math.trunc(a / safeB);
  const storedValue = targetIsFloat ? rawDivision : Math.trunc(rawDivision);
  const modResult = a % safeB;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Integer Division vs. Float Division & Modulus</h3>
          <p className="text-sm text-slate-600">
            Explore why <code className="font-mono">float x = 3 / 2;</code> produces <code className="font-mono">1.0</code>, while <code className="font-mono">3.0 / 2</code> produces <code className="font-mono">1.5</code>.
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setA(3); setB(2); setAIsFloat(false); setTargetIsFloat(true); }}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
          >
            float x = 3/2
          </button>
          <button
            type="button"
            onClick={() => { setA(3); setB(2); setAIsFloat(true); setTargetIsFloat(true); }}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
          >
            float x = 3.0/2
          </button>
          <button
            type="button"
            onClick={() => { setA(7); setB(10); setAIsFloat(false); setTargetIsFloat(false); }}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
          >
            7 % 10
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Left operand (a): <strong className="font-mono text-slate-900 tabular-nums">{aIsFloat ? `${a}.0` : a}</strong></span>
              <button
                type="button"
                onClick={() => setAIsFloat((v) => !v)}
                className="text-sky-700 font-medium hover:underline cursor-pointer"
              >
                Switch to {aIsFloat ? 'int literal' : 'float literal (.0)'}
              </button>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-full accent-sky-600"
              aria-label="Left operand a"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Right operand (b): <strong className="font-mono text-slate-900 tabular-nums">{safeB}</strong></span>
              <span>Target variable type:</span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={safeB}
              onChange={(e) => setB(Number(e.target.value))}
              className="w-full accent-sky-600"
              aria-label="Right operand b"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTargetIsFloat(false)}
                className={`px-3 py-1 text-xs font-mono rounded border cursor-pointer ${!targetIsFloat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-700'}`}
              >
                int x
              </button>
              <button
                type="button"
                onClick={() => setTargetIsFloat(true)}
                className={`px-3 py-1 text-xs font-mono rounded border cursor-pointer ${targetIsFloat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-700'}`}
              >
                float x
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 font-mono text-sm space-y-1.5">
            <div>
              <span className="text-sky-400">{targetIsFloat ? 'float' : 'int'}</span> x ={' '}
              {aIsFloat ? `${a}.0` : a} / {safeB};
            </div>
            <div className="text-xs text-slate-400">
              Step 1 (Division): {aIsFloat ? `${a}.0` : a} / {safeB} =&gt;{' '}
              <span className="text-amber-300">
                {aIsFloat ? rawDivision.toFixed(3).replace(/\.?0+$/, '') : rawDivision}
              </span>{' '}
              ({aIsFloat ? 'floating-point' : 'integer division'})
            </div>
            <div className="text-xs text-slate-400">
              Step 2 (Assign to {targetIsFloat ? 'float' : 'int'}): x =&gt;{' '}
              <span className="text-emerald-300 font-semibold">
                {targetIsFloat ? storedValue.toFixed(2) : storedValue}
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3.5 text-sm flex items-center justify-between">
            <div>
              <div className="font-mono font-medium text-slate-900">
                {a} % {safeB} = <span className="text-sky-700 font-semibold tabular-nums">{modResult}</span>
              </div>
              <div className="text-xs text-slate-500">
                {a} = ({Math.trunc(a / safeB)} × {safeB}) + {modResult} remainder
              </div>
            </div>
            <span className="text-xs font-mono text-slate-600 tabular-nums">
              {modResult === 0 ? 'Divisible' : 'Remainder'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 5: Relational, Logical & Short-Circuit ---------------- */
export function Step5LogicShortCircuitSandbox() {
  const [op, setOp] = useState<'||' | '&&'>('||');
  const [leftTruth, setLeftTruth] = useState<boolean>(true);
  const [initialX, setInitialX] = useState(5);

  const shortCircuits = (op === '||' && leftTruth) || (op === '&&' && !leftTruth);
  const finalX = shortCircuits ? initialX : initialX + 1;
  const exprResult = op === '||' ? (leftTruth || finalX > 0 ? 1 : 0) : leftTruth && finalX > 0 ? 1 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Short-Circuit Evaluation Tracer</h3>
          <p className="text-sm text-slate-600">
            When the left operand decides the logical outcome, C never executes the right side (preventing side effects).
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setOp('||'); setLeftTruth(true); }}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
          >
            (3==3) || (...)
          </button>
          <button
            type="button"
            onClick={() => { setOp('&&'); setLeftTruth(false); }}
            className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
          >
            (0) && (...)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setOp('||')}
            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md cursor-pointer ${op === '||' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            OR (||)
          </button>
          <button
            type="button"
            onClick={() => setOp('&&')}
            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md cursor-pointer ${op === '&&' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
          >
            AND (&&)
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setLeftTruth(true)}
            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md cursor-pointer ${leftTruth ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}`}
          >
            Left = 1 (True)
          </button>
          <button
            type="button"
            onClick={() => setLeftTruth(false)}
            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md cursor-pointer ${!leftTruth ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-600'}`}
          >
            Left = 0 (False)
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600">
          Initial <code className="font-mono text-slate-900">x</code>:
          <input
            type="number"
            value={initialX}
            min={-5}
            max={20}
            onChange={(e) => setInitialX(Number(e.target.value) || 0)}
            className="w-16 px-2 py-1 font-mono bg-white border border-slate-200 rounded text-slate-900 tabular-nums"
          />
        </label>
      </div>

      <div className="bg-slate-900 text-slate-100 rounded-lg p-4 font-mono text-sm">
        <span className="text-sky-400">int</span> res = (
        <span className={leftTruth ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
          {leftTruth ? '3 == 3' : '0'}
        </span>
        ){' '}
        <span className="text-amber-300 font-semibold">{op}</span>{' '}
        <span className={shortCircuits ? 'line-through text-slate-500' : 'text-emerald-300'}>
          ((x = x + 1) &gt; 0)
        </span>
        ;
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border border-slate-200 bg-white rounded-lg p-3.5">
          <div className="text-xs text-slate-500">1. Left Operand</div>
          <div className={`mt-1 font-mono text-base font-semibold ${leftTruth ? 'text-emerald-700' : 'text-rose-700'}`}>
            {leftTruth ? '1 (TRUE)' : '0 (FALSE)'}
          </div>
        </div>
        <div className="border border-slate-200 bg-white rounded-lg p-3.5">
          <div className="text-xs text-slate-500">2. Right Side Side-Effect</div>
          <div className={`mt-1 font-mono text-base font-semibold ${shortCircuits ? 'text-amber-700' : 'text-sky-700'}`}>
            {shortCircuits ? 'SKIPPED (Short-Circuit)' : 'EXECUTED (x = x + 1)'}
          </div>
        </div>
        <div className="border border-slate-200 bg-white rounded-lg p-3.5">
          <div className="text-xs text-slate-500">3. Final State</div>
          <div className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
            res = {exprResult} · x = {finalX}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 6: Increment/Decrement, Bitwise & Ternary ---------------- */
export function Step6OperatorsLabSandbox() {
  const [xStart, setXStart] = useState(5);
  const [incMode, setIncMode] = useState<'post' | 'pre'>('post');
  const [incPhase, setIncPhase] = useState<0 | 1 | 2>(0);

  const [bitOp, setBitOp] = useState<'&' | '|' | '^' | '<<' | '>>'>('&');
  const [leftHex, setLeftHex] = useState('77');
  const [rightHex, setRightHex] = useState('03');

  const xAfter = xStart + 1;
  const yVal = incMode === 'post' ? (incPhase >= 1 ? xStart : '?') : incPhase >= 2 ? xAfter : '?';
  const xDisplayed =
    incMode === 'post'
      ? incPhase >= 2
        ? xAfter
        : xStart
      : incPhase >= 1
        ? xAfter
        : xStart;

  const leftVal = parseInt(leftHex || '0', 16) & 0xfff;
  const rightVal = parseInt(rightHex || '0', 16) & 0xfff;
  const bitResult = useMemo(() => {
    switch (bitOp) {
      case '&':
        return leftVal & rightVal;
      case '|':
        return leftVal | rightVal;
      case '^':
        return leftVal ^ rightVal;
      case '<<':
        return (leftVal << Math.min(rightVal, 11)) & 0xfff;
      case '>>':
        return leftVal >> Math.min(rightVal, 11);
    }
  }, [bitOp, leftVal, rightVal]);

  const to12Bits = (n: number) => n.toString(2).padStart(12, '0');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prefix vs Postfix */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Prefix vs. Postfix Stepper</h3>
              <p className="text-xs text-slate-600">Step through execution order for y = x++ vs. y = ++x.</p>
            </div>
            <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => { setIncMode('post'); setIncPhase(0); }}
                className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer ${incMode === 'post' ? 'bg-white shadow-sm font-semibold text-slate-900' : 'text-slate-600'}`}
              >
                y = x++
              </button>
              <button
                type="button"
                onClick={() => { setIncMode('pre'); setIncPhase(0); }}
                className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer ${incMode === 'pre' ? 'bg-white shadow-sm font-semibold text-slate-900' : 'text-slate-600'}`}
              >
                y = ++x
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="text-xs text-slate-600 flex items-center gap-2">
              Initial x:
              <input
                type="number"
                value={xStart}
                onChange={(e) => { setXStart(Number(e.target.value) || 0); setIncPhase(0); }}
                className="w-16 px-2 py-1 font-mono border border-slate-200 rounded bg-white text-slate-900 tabular-nums"
              />
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIncPhase((p) => (p < 2 ? ((p + 1) as 0 | 1 | 2) : 0))}
                className="px-3 py-1.5 text-xs font-medium bg-sky-600 text-white rounded-md hover:bg-sky-700 cursor-pointer flex items-center gap-1"
              >
                {incPhase < 2 ? 'Next Micro-Step' : 'Restart'} <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIncPhase(0)}
                className="p-1.5 text-slate-600 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer"
                aria-label="Reset stepper"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 font-mono text-xs space-y-1.5">
            <div className={incPhase === 0 ? 'text-sky-300 font-semibold' : 'text-slate-400'}>
              0. int x = {xStart}, y;
            </div>
            <div className={incPhase === 1 ? 'text-amber-300 font-semibold' : 'text-slate-400'}>
              1. {incMode === 'post' ? 'y = x;  /* evaluate x first */' : 'x = x + 1;  /* increment first */'}
            </div>
            <div className={incPhase === 2 ? 'text-emerald-300 font-semibold' : 'text-slate-400'}>
              2. {incMode === 'post' ? 'x = x + 1;  /* increment after */' : 'y = x;  /* evaluate incremented x */'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="border border-slate-200 bg-white rounded-lg p-3 text-center">
              <div className="text-xs font-mono text-slate-500">x in memory</div>
              <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums">{xDisplayed}</div>
            </div>
            <div className="border border-slate-200 bg-white rounded-lg p-3 text-center">
              <div className="text-xs font-mono text-slate-500">y assigned</div>
              <div className="text-xl font-mono font-semibold text-sky-700 tabular-nums">{yVal}</div>
            </div>
          </div>
        </div>

        {/* Bitwise Bit Grid */}
        <div className="space-y-4 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">12-Bit Bitwise Calculator</h3>
              <p className="text-xs text-slate-600">Inspect bit-by-bit &, |, ^, &lt;&lt;, &gt;&gt; from Lecture 2.</p>
            </div>
            <div className="flex gap-1">
              {[
                { label: '0x77 & 0x3', op: '&' as const, l: '77', r: '3' },
                { label: '0x770 ^ 0x773', op: '^' as const, l: '770', r: '773' },
                { label: '0x01 << 4', op: '<<' as const, l: '1', r: '4' },
              ].map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => { setBitOp(ex.op); setLeftHex(ex.l); setRightHex(ex.r); }}
                  className="px-2 py-1 text-[11px] font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-slate-900 text-white rounded px-2.5 py-1 font-mono text-xs">
              <span className="text-sky-400 mr-1">0x</span>
              <input
                type="text"
                maxLength={3}
                value={leftHex}
                onChange={(e) => setLeftHex(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                className="w-12 bg-transparent uppercase focus:outline-none"
                aria-label="Left hex operand"
              />
            </div>
            <select
              value={bitOp}
              onChange={(e) => setBitOp(e.target.value as '&' | '|' | '^' | '<<' | '>>')}
              className="px-2.5 py-1 font-mono text-xs bg-white border border-slate-200 rounded font-semibold"
              aria-label="Bitwise operator"
            >
              <option value="&">&amp; (AND)</option>
              <option value="|">| (OR)</option>
              <option value="^">^ (XOR)</option>
              <option value="<<">&lt;&lt; (L-Shift)</option>
              <option value=">>">&gt;&gt; (R-Shift)</option>
            </select>
            <div className="flex items-center bg-slate-900 text-white rounded px-2.5 py-1 font-mono text-xs">
              <span className="text-sky-400 mr-1">{bitOp === '<<' || bitOp === '>>' ? '' : '0x'}</span>
              <input
                type="text"
                maxLength={3}
                value={rightHex}
                onChange={(e) => setRightHex(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                className="w-12 bg-transparent uppercase focus:outline-none"
                aria-label="Right operand"
              />
            </div>
            <span className="font-mono text-xs font-semibold text-sky-700 ml-auto">
              = 0x{bitResult.toString(16).toUpperCase()} ({bitResult})
            </span>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 font-mono text-xs space-y-2 overflow-x-auto">
            <div className="flex justify-between">
              <span className="text-slate-400">Left (0x{leftVal.toString(16).toUpperCase()})</span>
              <span className="tracking-widest tabular-nums">{to12Bits(leftVal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Right ({bitOp === '<<' || bitOp === '>>' ? `shift ${rightVal}` : `0x${rightVal.toString(16).toUpperCase()}`})</span>
              <span className="tracking-widest tabular-nums">{to12Bits(rightVal)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-700 pt-2 text-emerald-300 font-semibold">
              <span>Result (0x{bitResult.toString(16).toUpperCase()})</span>
              <span className="tracking-widest tabular-nums">{to12Bits(bitResult)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ternary Translator */}
      <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-slate-900">Ternary Operator <code className="font-mono">?:</code> Equivalence</div>
          <p className="text-xs text-slate-600">
            <code className="font-mono">sign = (x &gt; 0) ? 1 : -1;</code> and <code className="font-mono">isodd = (x % 2 == 1) ? 1 : 0;</code>
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-600">With x = {xDisplayed}:</span>
          <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-slate-900 tabular-nums">
            sign = {xDisplayed > 0 ? 1 : -1}
          </span>
          <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-slate-900 tabular-nums">
            isodd = {Math.abs(xDisplayed % 2) === 1 ? 1 : 0}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Step 7: Type Conversion & Precedence ---------------- */
export function Step7ConversionPrecedenceSandbox() {
  const [charInput, setCharInput] = useState('g');
  const [showParens, setShowParens] = useState(true);

  const ch = (charInput[0] || 'a');
  const code = ch.charCodeAt(0);
  const isUpper = code >= 65 && code <= 90 ? 1 : 0;
  const isLower = code >= 97 && code <= 122;
  const convertedCode = !isUpper && isLower ? code - 97 + 65 : code;
  const convertedChar = String.fromCharCode(convertedCode);

  const expressions = [
    { raw: 'y = x * 3 + 2;', grouped: 'y = ((x * 3) + 2);', rule: '* has higher precedence than +; = runs last.' },
    { raw: 'x != 0 && y == 0', grouped: '(x != 0) && (y == 0)', rule: '!= and == have higher precedence than &&.' },
    { raw: "d = c >= '0' && c <= '9';", grouped: "d = ((c >= '0') && (c <= '9'));", rule: 'Relational >=, <= bind tighter than &&, which binds tighter than =.' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900">char to int Promotion (ASCII Math)</h3>
            <p className="text-xs text-slate-600">
              C promotes <code className="font-mono">char</code> to <code className="font-mono">int</code> automatically during comparisons and arithmetic.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-600 flex items-center gap-2">
              Input char <code className="font-mono text-slate-900">c</code>:
              <input
                type="text"
                maxLength={1}
                value={charInput}
                onChange={(e) => setCharInput(e.target.value || 'a')}
                className="w-12 text-center py-1.5 font-mono text-base font-semibold bg-white border border-slate-200 rounded-md"
              />
            </label>
            <div className="flex gap-1">
              {['a', 'g', 'Z', '5'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setCharInput(sample)}
                  className="px-2.5 py-1 text-xs font-mono border border-slate-200 rounded bg-white hover:border-slate-300 cursor-pointer"
                >
                  '{sample}'
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-lg p-3.5 font-mono text-xs space-y-2">
            <div>isupper = (c &gt;= 'A' &amp;&amp; c &lt;= 'Z') ? 1 : 0; <span className="text-sky-300">// {isUpper}</span></div>
            {!isUpper && isLower ? (
              <>
                <div className="text-amber-300">
                  c = c - 'a' + 'A';  // {code} - 97 + 65 = {convertedCode}
                </div>
                <div className="text-emerald-300 font-semibold">
                  Resulting char: '{convertedChar}' (ASCII {convertedCode})
                </div>
              </>
            ) : (
              <div className="text-slate-400">
                {isUpper ? `Already uppercase ('${ch}', ASCII ${code}).` : `'${ch}' (ASCII ${code}) is not a lowercase letter.`}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Precedence Parenthesizer</h3>
              <p className="text-xs text-slate-600">Toggle explicit parentheses to see compiler grouping.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowParens((v) => !v)}
              className={`px-3 py-1 text-xs font-medium rounded-md border cursor-pointer ${
                showParens ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {showParens ? 'Hide ( )' : 'Show ( )'}
            </button>
          </div>

          <div className="space-y-2.5">
            {expressions.map((item) => (
              <div key={item.raw} className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="font-mono text-sm font-medium text-slate-900">
                  {showParens ? item.grouped : item.raw}
                </div>
                <div className="mt-1 text-xs text-slate-600">{item.rule}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
