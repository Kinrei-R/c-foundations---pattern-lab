export type TrackId = 'lecture2' | 'patterns';

export interface LessonStep {
  id: number;
  title: string;
  shortTitle: string;
  track: TrackId;
  sourceRef: string;
  summary: string;
  keyTakeaways: string[];
  checkpointQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const LESSON_STEPS: LessonStep[] = [
  {
    id: 1,
    title: 'Variables, Identifiers & Naming Rules',
    shortTitle: 'Variables & Names',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 2–7',
    summary:
      'C is static, typed, structured, and compiled. Every variable links a name to a typed location in memory, and variable names must obey strict C identifier rules.',
    keyTakeaways: [
      'Identifiers may contain letters, digits, and underscores (_), and must not start with a digit.',
      'Reserved C keywords like for, while, int, or long cannot be used as variable names.',
      'Names are case-sensitive: int x; and int X; declare two completely separate variables.',
    ],
    checkpointQuestion: {
      prompt: 'Which of the following is a valid C variable declaration?',
      options: ['int 2ndscore;', 'int money$owed;', 'int total_count;', 'int long;'],
      correctIndex: 2,
      explanation:
        'total_count uses only letters and an underscore, starts with a letter, and is not a keyword. 2ndscore starts with a digit, $ is illegal, and long is a keyword.',
    },
  },
  {
    id: 2,
    title: 'Data Types, Sizes & Byte Endianness',
    shortTitle: 'Types & Endianness',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 8–11',
    summary:
      'C guarantees relative type sizes (char < short <= int <= long) while exact byte widths vary by machine. Multi-byte numbers are stored in either Big Endian or Little Endian byte order.',
    keyTakeaways: [
      'Adding unsigned doubles the positive range because the sign bit becomes an extra magnitude bit.',
      'Big Endian (network / PowerPC) places the Most Significant Byte at the lowest memory address.',
      'Little Endian (x86 / x86-64) places the Least Significant Byte at the lowest memory address.',
    ],
    checkpointQuestion: {
      prompt: 'On an x86 (Little Endian) CPU, which byte of 0x12345678 sits at the lowest memory address?',
      options: ['0x12 (MSB)', '0x34', '0x56', '0x78 (LSB)'],
      correctIndex: 3,
      explanation:
        'Little Endian places the Least Significant Byte (0x78) at the lowest address first, followed by 0x56, 0x34, and 0x12.',
    },
  },
  {
    id: 3,
    title: 'Constants, Number Bases & Enumerations',
    shortTitle: 'Constants & Enums',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 12–15',
    summary:
      'Literal constants can be written in decimal, hexadecimal (0x...), or octal (leading 0). Adjacent string literals auto-concatenate, and enums assign sequential integers automatically.',
    keyTakeaways: [
      'A leading 0 denotes octal: 017 in octal equals (1 × 8) + 7 = 15 in decimal, not 17.',
      'Adjacent string literals like "hel""lo" compile into "hello", whereas "hel"+"lo" is an illegal pointer addition.',
      'Each unspecified enum member increments by 1 from the previous value (even if negative!).',
    ],
    checkpointQuestion: {
      prompt: 'Given enum sz { S=0, L=-3, XL }; what is the integer value of XL?',
      options: ['1', '-2', '-4', '4'],
      correctIndex: 1,
      explanation:
        'Because L is explicitly -3, the next enumerator XL automatically receives L + 1 = -3 + 1 = -2.',
    },
  },
  {
    id: 4,
    title: 'Arithmetic, Integer Division & Modulus',
    shortTitle: 'Arithmetic & %',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 17–18',
    summary:
      'When both operands of / are integers, C performs integer division and discards any fractional remainder. The % operator returns the integer remainder—essential for pattern parity checks like x % 2.',
    keyTakeaways: [
      'float x = 3 / 2; produces 1.0 because 3 / 2 evaluates as integer division before assignment.',
      'Promoting either operand (3.0 / 2) produces floating-point division (1.5).',
      'If a < b for positive integers (e.g., 7 % 10), a % b equals a (7).',
    ],
    checkpointQuestion: {
      prompt: 'What value is stored in x after: int x = 3.0 / 2;',
      options: ['1.5', '2', '1', 'Compile error'],
      correctIndex: 2,
      explanation:
        '3.0 / 2 evaluates to 1.5, but assigning a float/double to an int truncates the decimal part, storing 1.',
    },
  },
  {
    id: 5,
    title: 'Relational, Logical & Short-Circuit Evaluation',
    shortTitle: 'Logic & Short-Circuit',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 19–21',
    summary:
      'C represents false as 0 and true as any non-zero value (1 by convention). Logical && and || evaluate left-to-right and stop immediately once the outcome is guaranteed.',
    keyTakeaways: [
      'In (3==3) || ((c=getchar())==\'y\'), the left side is true (1), so getchar() is never called.',
      'In (0) && ((x=x+1)>0), the left side is false (0), so x=x+1 is skipped completely.',
      'Watch out for = (assignment) instead of == (equality) inside conditions, and float == precision issues.',
    ],
    checkpointQuestion: {
      prompt: 'If x starts at 5, what is x after evaluating: int r = (0) && ((x = x + 1) > 0);',
      options: ['6', '5', '1', '0'],
      correctIndex: 1,
      explanation:
        'Because the left operand of && is 0 (false), C short-circuits and never executes (x = x + 1). So x stays 5.',
    },
  },
  {
    id: 6,
    title: 'Increment/Decrement, Bitwise & Ternary ?:',
    shortTitle: '++ / Bitwise / ?:',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 22–26',
    summary:
      'Prefix (++x) updates before returning the value; postfix (x++) returns the old value first. Bitwise operators (&, |, ^, <<, >>) manipulate individual bits, and ?: condenses if/else assignments.',
    keyTakeaways: [
      'y = x++ means y = x; then x = x + 1. In contrast, y = ++x means x = x + 1; then y = x.',
      'Left shift (x << k) shifts bits left by k (multiplying by 2^k); right shift (x >> k) shifts right.',
      'cond ? exprA : exprB evaluates exprA if cond is non-zero, otherwise exprB.',
    ],
    checkpointQuestion: {
      prompt: 'What does 0x770 ^ 0x773 evaluate to in hexadecimal?',
      options: ['0x770', '0x773', '0x3', '0x0'],
      correctIndex: 2,
      explanation:
        'XOR (^) outputs 1 only where bits differ. The high hex digits 77 match and cancel to 0; 0x0 ^ 0x3 = 0x3.',
    },
  },
  {
    id: 7,
    title: 'Type Conversions & Operator Precedence',
    shortTitle: 'Casting & Precedence',
    track: 'lecture2',
    sourceRef: 'Lecture 2 · Slides 28–29',
    summary:
      'In mixed expressions, C automatically promotes lower-precision operands to higher precision (int to float, char to int). Operator precedence controls grouping when parentheses are omitted.',
    keyTakeaways: [
      'char values are automatically promoted to int, allowing ASCII arithmetic like c - \'a\' + \'A\'.',
      '*, /, % bind tighter than + and -; == and != bind tighter than && and ||.',
      'Assignment (=) has very low priority, so d = c>=\'0\' && c<=\'9\' assigns the boolean result (0 or 1) to d.',
    ],
    checkpointQuestion: {
      prompt: 'If char c = \'d\'; what does c - \'a\' + \'A\' evaluate to?',
      options: ['\'D\'', '\'d\'', '3', 'Compile error'],
      correctIndex: 0,
      explanation:
        '\'d\' - \'a\' is 3 in ASCII. Adding \'A\' shifts 3 letters past \'A\', yielding \'D\'.',
    },
  },
  {
    id: 8,
    title: 'Bridge: How Operators Drive Nested Loops',
    shortTitle: 'Loop Foundations',
    track: 'patterns',
    sourceRef: 'Practice Lab · Intro',
    summary:
      'Every star pattern in the C Lab is built directly from Lecture 2 tools: int counters (i, j), arithmetic bounds (N - i, 2 * i - 1), and relational/logical conditions (j == 1 || j == 2 * i - 1).',
    keyTakeaways: [
      'The outer loop (i) controls the row number from top to bottom.',
      'The first inner loop prints (N - i) leading spaces to push stars toward the center.',
      'The second inner loop prints (2 * i - 1) columns, choosing "*" on boundary cells and " " inside.',
    ],
    checkpointQuestion: {
      prompt: 'For row i = 3 in a centered pyramid of height N = 5, how many leading spaces are printed?',
      options: ['1', '2', '3', '5'],
      correctIndex: 1,
      explanation: 'Leading spaces equal N - i. With N = 5 and i = 3, N - i = 5 - 3 = 2 leading spaces.',
    },
  },
  {
    id: 9,
    title: 'Patterns 1–3: Hollow Pyramids & Diamond',
    shortTitle: 'Pyramids & Diamond',
    track: 'patterns',
    sourceRef: 'Practice Lab · Problems 1–3',
    summary:
      'Step through the Hollow Centered Pyramid, Hollow Inverted Pyramid, and Hollow Diamond cell by cell. Observe how reversing the outer loop and combining two halves creates symmetry.',
    keyTakeaways: [
      'Hollow Centered Pyramid prints "*" when i == N (bottom base) OR j == 1 (left edge) OR j == 2*i-1 (right edge).',
      'Hollow Inverted Pyramid uses the exact same inner loops, only changing the outer loop to i = N down to 1.',
      'Hollow Diamond runs i = 1..N (without base fill), then mirrors with i = N-1 down to 1.',
    ],
    checkpointQuestion: {
      prompt: 'How many total rows does a Hollow Diamond print when N = 5?',
      options: ['5 rows', '9 rows', '10 rows', '11 rows'],
      correctIndex: 1,
      explanation: 'Upper half prints N = 5 rows; lower half prints N - 1 = 4 rows. Total = 2*N - 1 = 9 rows.',
    },
  },
  {
    id: 10,
    title: 'Patterns 4–5: Combined Pyramid & Number 8',
    shortTitle: 'Combo & Pattern 8',
    track: 'patterns',
    sourceRef: 'Practice Lab · Problems 4–5',
    summary:
      'Combine a filled upper pyramid with a hollow lower pyramid (Problem 4), and master rectangular boundary logic for the Number 8-Style Hollow Pattern (Problem 5).',
    keyTakeaways: [
      'Problem 4 keeps the upper half solid (always print "*") and makes the lower half (i = N-1 down to 1) hollow.',
      'Problem 5 uses a fixed width (2*N - 1) and prints "*" along 3 horizontal bars (top, middle, bottom) and 2 vertical walls (j == 1 || j == width).',
      'For N = 5, Problem 5 has width 9 and 7 rows: top bar, 2 hollow rows, middle bar, 2 hollow rows, bottom bar.',
    ],
    checkpointQuestion: {
      prompt: 'In Problem 5 (Number 8 Pattern), which columns always print "*" on every row?',
      options: ['Only j == N', 'j == 1 and j == width', 'j == i and j == width', 'All odd columns'],
      correctIndex: 1,
      explanation:
        'The left vertical wall is j == 1 and the right vertical wall is j == width (2*N - 1), so both print "*" on every row.',
    },
  },
];

export interface PopQuizItem {
  id: string;
  group: 'Pop Quiz I (Naming)' | 'Pop Quiz II (Literals & Enums)' | 'Pattern Formulas';
  code: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const POP_QUIZZES: PopQuizItem[] = [
  {
    id: 'pq1-1',
    group: 'Pop Quiz I (Naming)',
    code: 'int money$owed;',
    question: 'Is this variable declaration valid in standard C?',
    options: ['Correct', 'Incorrect'],
    correctIndex: 1,
    explanation: 'Incorrect: C identifiers can only contain letters, digits, and underscores (_). The $ symbol is not allowed.',
  },
  {
    id: 'pq1-2',
    group: 'Pop Quiz I (Naming)',
    code: 'int total_count;',
    question: 'Is this variable declaration valid in C?',
    options: ['Correct', 'Incorrect'],
    correctIndex: 0,
    explanation: 'Correct: total_count starts with a letter and uses only letters and an underscore.',
  },
  {
    id: 'pq1-3',
    group: 'Pop Quiz I (Naming)',
    code: 'int score2;',
    question: 'Is this variable declaration valid in C?',
    options: ['Correct', 'Incorrect'],
    correctIndex: 0,
    explanation: 'Correct: Digits are allowed in variable names as long as they are not the first character.',
  },
  {
    id: 'pq1-4',
    group: 'Pop Quiz I (Naming)',
    code: 'int 2ndscore;',
    question: 'Is this variable declaration valid in C?',
    options: ['Correct', 'Incorrect'],
    correctIndex: 1,
    explanation: 'Incorrect: Variable names must start with a letter (or underscore), never a digit.',
  },
  {
    id: 'pq1-5',
    group: 'Pop Quiz I (Naming)',
    code: 'int long;',
    question: 'Is this variable declaration valid in C?',
    options: ['Correct', 'Incorrect'],
    correctIndex: 1,
    explanation: 'Incorrect: long is a reserved C keyword and cannot be used as an identifier.',
  },
  {
    id: 'pq2-1',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'int x = 017; int y = 12; /* is x > y? */',
    question: 'Does x > y evaluate to true (1) or false (0)?',
    options: ['True (1): x > y', 'False (0): x <= y'],
    correctIndex: 0,
    explanation: '017 starts with 0, making it an octal literal: 1×8 + 7 = 15. Since 15 > 12, x > y is True (1).',
  },
  {
    id: 'pq2-2',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'short int s = 0xFFFF12;',
    question: 'Is assigning 0xFFFF12 to a 16-bit short int safe/correct?',
    options: ['Safe, fits cleanly', 'Overflow / truncation'],
    correctIndex: 1,
    explanation: '0xFFFF12 needs 24 bits (6 hex digits), while a typical 16-bit short int holds only 4 hex digits (up to 0xFFFF). High bits get truncated.',
  },
  {
    id: 'pq2-3',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'char c = -1; unsigned char uc = -1;',
    question: 'Do both statements compile in C, and what is uc?',
    options: ['Both compile; uc wraps to 255', 'uc causes a compile error'],
    correctIndex: 0,
    explanation: 'C allows implicit conversion of -1 to unsigned char via modulo 256 arithmetic, resulting in 255 (0xFF).',
  },
  {
    id: 'pq2-4',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'puts("hel"+"lo");  vs  puts("hel""lo");',
    question: 'Which statement is valid in C?',
    options: ['puts("hel"+"lo");', 'puts("hel""lo");'],
    correctIndex: 1,
    explanation: 'Adjacent string literals ("hel""lo") are concatenated at compile time into "hello". The + operator cannot add two string pointers.',
  },
  {
    id: 'pq2-5',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'enum sz { S=0, L=3, XL };',
    question: 'What is the value of XL?',
    options: ['2', '3', '4', '0'],
    correctIndex: 2,
    explanation: 'XL follows L=3 without an explicit value, so the compiler assigns L + 1 = 4.',
  },
  {
    id: 'pq2-6',
    group: 'Pop Quiz II (Literals & Enums)',
    code: 'enum sz { S=0, L=-3, XL };',
    question: 'What is the value of XL?',
    options: ['-4', '-2', '1', '0'],
    correctIndex: 1,
    explanation: 'XL increments from L = -3 by +1, giving -2.',
  },
  {
    id: 'pat-1',
    group: 'Pattern Formulas',
    code: 'for (j = 1; j <= 2 * i - 1; j++)',
    question: 'In Problem 1 (Hollow Centered Pyramid), which condition prints "*" instead of " "?',
    options: [
      'i == 1 || j == 1 || j == N',
      'i == N || j == 1 || j == 2 * i - 1',
      'i == N && j == 1',
    ],
    correctIndex: 1,
    explanation: 'We want "*" on the bottom base (i == N), the left edge (j == 1), and the right edge (j == 2 * i - 1).',
  },
  {
    id: 'pat-2',
    group: 'Pattern Formulas',
    code: '/* Hollow Inverted Pyramid */',
    question: 'How does the outer loop of Problem 2 differ from Problem 1?',
    options: [
      'for (i = N; i >= 1; i--)',
      'for (i = 1; i <= 2 * N; i++)',
      'for (j = N; j >= 1; j--)',
    ],
    correctIndex: 0,
    explanation: 'Counting i down from N to 1 automatically reverses the leading spaces (N - i goes 0, 1, 2...) and width (2*i - 1 shrinks).',
  },
];

export type PatternId = 'p1' | 'p2' | 'p3' | 'p4' | 'p5';

export interface PatternTraceStep {
  rowIdx: number;
  colIdx: number;
  iVal: number;
  jVal: number;
  phase: 'space' | 'body';
  char: '*' | ' ';
  widthExpr: string;
  widthVal: number;
  spacesCount: number;
  conditionText: string;
  conditionPassed: boolean;
  codeLine: number;
  note: string;
}

export interface PatternDefinition {
  id: PatternId;
  number: number;
  name: string;
  shortName: string;
  description: string;
  cCode: string[];
  buildTrace: (N: number) => {
    gridWidth: number;
    rowCount: number;
    steps: PatternTraceStep[];
  };
}

export const PATTERNS: PatternDefinition[] = [
  {
    id: 'p1',
    number: 1,
    shortName: 'Hollow Pyramid',
    name: '1. Hollow Centered Pyramid',
    description:
      'Prints N rows. Each row i prints (N - i) leading spaces, then (2*i - 1) columns where only the bottom row (i == N) or edges (j == 1 || j == 2*i - 1) print "*".',
    cCode: [
      'for (i = 1; i <= N; i++) {',
      '    for (j = 1; j <= N - i; j++)',
      '        printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++) {',
      '        if (i == N || j == 1 || j == 2 * i - 1)',
      '            printf("*");',
      '        else',
      '            printf(" ");',
      '    }',
      '    printf("\\n");',
      '}',
    ],
    buildTrace: (N: number) => {
      const steps: PatternTraceStep[] = [];
      const gridWidth = 2 * N - 1;
      for (let i = 1; i <= N; i++) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx: i - 1,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `j (${s}) <= N - i (${spaces})`,
            conditionPassed: true,
            codeLine: 2,
            note: `Leading space ${s} of ${spaces} (N - i = ${N} - ${i})`,
          });
        }
        for (let j = 1; j <= w; j++) {
          const isStar = i === N || j === 1 || j === w;
          steps.push({
            rowIdx: i - 1,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `i==${N} (${i === N ? 'T' : 'F'}) || j==1 (${j === 1 ? 'T' : 'F'}) || j==${w} (${j === w ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: isStar ? 5 : 7,
            note: isStar
              ? i === N
                ? `Base row (i == N): print '*'`
                : j === 1
                  ? `Left border (j == 1): print '*'`
                  : `Right border (j == 2*i-1 = ${w}): print '*'`
              : `Interior cell (1 < j < ${w} and i < ${N}): print space`,
          });
        }
      }
      return { gridWidth, rowCount: N, steps };
    },
  },
  {
    id: 'p2',
    number: 2,
    shortName: 'Inverted Hollow',
    name: '2. Hollow Inverted Pyramid',
    description:
      'Exact mirror of Problem 1: the outer loop runs i from N down to 1. The top row (i == N) is solid, and subsequent rows grow narrower with more leading spaces.',
    cCode: [
      'for (i = N; i >= 1; i--) {',
      '    for (j = 1; j <= N - i; j++)',
      '        printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++) {',
      '        if (i == N || j == 1 || j == 2 * i - 1)',
      '            printf("*");',
      '        else',
      '            printf(" ");',
      '    }',
      '    printf("\\n");',
      '}',
    ],
    buildTrace: (N: number) => {
      const steps: PatternTraceStep[] = [];
      const gridWidth = 2 * N - 1;
      let rowIdx = 0;
      for (let i = N; i >= 1; i--) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `j (${s}) <= N - i (${spaces})`,
            conditionPassed: true,
            codeLine: 2,
            note: `Leading space ${s} of ${spaces} (N - i = ${N} - ${i})`,
          });
        }
        for (let j = 1; j <= w; j++) {
          const isStar = i === N || j === 1 || j === w;
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `i==${N} (${i === N ? 'T' : 'F'}) || j==1 (${j === 1 ? 'T' : 'F'}) || j==${w} (${j === w ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: isStar ? 5 : 7,
            note: isStar
              ? i === N
                ? `Top base (i == N): print '*'`
                : j === 1
                  ? `Left border (j == 1): print '*'`
                  : `Right border (j == ${w}): print '*'`
              : `Hollow interior: print space`,
          });
        }
        rowIdx++;
      }
      return { gridWidth, rowCount: N, steps };
    },
  },
  {
    id: 'p3',
    number: 3,
    shortName: 'Hollow Diamond',
    name: '3. Hollow Diamond',
    description:
      'Combines an upper hollow pyramid (i = 1 to N, without filling row N) and a lower hollow inverted pyramid (i = N - 1 down to 1) for 2*N - 1 total rows.',
    cCode: [
      'for (i = 1; i <= N; i++) { /* Upper half */',
      '    for (j = 1; j <= N - i; j++) printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++)',
      '        printf((j == 1 || j == 2 * i - 1) ? "*" : " ");',
      '    printf("\\n");',
      '}',
      'for (i = N - 1; i >= 1; i--) { /* Lower half */',
      '    for (j = 1; j <= N - i; j++) printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++)',
      '        printf((j == 1 || j == 2 * i - 1) ? "*" : " ");',
      '    printf("\\n");',
      '}',
    ],
    buildTrace: (N: number) => {
      const steps: PatternTraceStep[] = [];
      const gridWidth = 2 * N - 1;
      let rowIdx = 0;
      for (let i = 1; i <= N; i++) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `Upper half: space ${s}/${spaces}`,
            conditionPassed: true,
            codeLine: 1,
            note: `Upper half row i=${i}: leading space ${s}/${spaces}`,
          });
        }
        for (let j = 1; j <= w; j++) {
          const isStar = j === 1 || j === w;
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `j==1 (${j === 1 ? 'T' : 'F'}) || j==${w} (${j === w ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: 3,
            note: isStar ? `Diamond upper edge: print '*'` : `Diamond hollow center: print space`,
          });
        }
        rowIdx++;
      }
      for (let i = N - 1; i >= 1; i--) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `Lower half: space ${s}/${spaces}`,
            conditionPassed: true,
            codeLine: 7,
            note: `Lower half row i=${i}: leading space ${s}/${spaces}`,
          });
        }
        for (let j = 1; j <= w; j++) {
          const isStar = j === 1 || j === w;
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `j==1 (${j === 1 ? 'T' : 'F'}) || j==${w} (${j === w ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: 9,
            note: isStar ? `Diamond lower edge: print '*'` : `Diamond hollow center: print space`,
          });
        }
        rowIdx++;
      }
      return { gridWidth, rowCount: 2 * N - 1, steps };
    },
  },
  {
    id: 'p4',
    number: 4,
    shortName: 'Filled + Hollow',
    name: '4. Filled Upper & Hollow Lower Pyramid',
    description:
      'Prints a solid filled pyramid for rows i = 1..N (all 2*i - 1 stars filled), followed by a hollow inverted pyramid for i = N - 1 down to 1.',
    cCode: [
      'for (i = 1; i <= N; i++) { /* Filled upper */',
      '    for (j = 1; j <= N - i; j++) printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++) printf("*");',
      '    printf("\\n");',
      '}',
      'for (i = N - 1; i >= 1; i--) { /* Hollow lower */',
      '    for (j = 1; j <= N - i; j++) printf(" ");',
      '    for (j = 1; j <= 2 * i - 1; j++)',
      '        printf((j == 1 || j == 2 * i - 1) ? "*" : " ");',
      '    printf("\\n");',
      '}',
    ],
    buildTrace: (N: number) => {
      const steps: PatternTraceStep[] = [];
      const gridWidth = 2 * N - 1;
      let rowIdx = 0;
      for (let i = 1; i <= N; i++) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `Upper filled: space ${s}/${spaces}`,
            conditionPassed: true,
            codeLine: 1,
            note: `Filled upper half i=${i}: leading space ${s}/${spaces}`,
          });
        }
        for (let j = 1; j <= w; j++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: '*',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `Always '*' (solid upper pyramid)`,
            conditionPassed: true,
            codeLine: 2,
            note: `Filled upper cell j=${j}/${w}: always print '*'`,
          });
        }
        rowIdx++;
      }
      for (let i = N - 1; i >= 1; i--) {
        const spaces = N - i;
        const w = 2 * i - 1;
        let col = 0;
        for (let s = 1; s <= spaces; s++) {
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: s,
            phase: 'space',
            char: ' ',
            widthExpr: 'N - i',
            widthVal: spaces,
            spacesCount: spaces,
            conditionText: `Lower hollow: space ${s}/${spaces}`,
            conditionPassed: true,
            codeLine: 6,
            note: `Hollow lower half i=${i}: leading space ${s}/${spaces}`,
          });
        }
        for (let j = 1; j <= w; j++) {
          const isStar = j === 1 || j === w;
          steps.push({
            rowIdx,
            colIdx: col++,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*i - 1',
            widthVal: w,
            spacesCount: spaces,
            conditionText: `j==1 (${j === 1 ? 'T' : 'F'}) || j==${w} (${j === w ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: 8,
            note: isStar ? `Lower hollow border: print '*'` : `Lower hollow interior: print space`,
          });
        }
        rowIdx++;
      }
      return { gridWidth, rowCount: 2 * N - 1, steps };
    },
  },
  {
    id: 'p5',
    number: 5,
    shortName: 'Number 8 Hollow',
    name: '5. Number 8-Style Hollow Pattern',
    description:
      'Draws a figure-8 rectangle of width (2*N - 1) and height (2*N - 3). Full star bars appear at the top (i == 1), middle (i == N - 1), and bottom (i == rows); all other rows print stars only at the left/right walls.',
    cCode: [
      'int width = 2 * N - 1;',
      'int rows = 2 * N - 3;',
      'for (i = 1; i <= rows; i++) {',
      '    for (j = 1; j <= width; j++) {',
      '        if (i == 1 || i == N - 1 || i == rows || j == 1 || j == width)',
      '            printf("*");',
      '        else',
      '            printf(" ");',
      '    }',
      '    printf("\\n");',
      '}',
    ],
    buildTrace: (N: number) => {
      const steps: PatternTraceStep[] = [];
      const width = 2 * N - 1;
      const rows = Math.max(3, 2 * N - 3);
      const midRow = N - 1;
      for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= width; j++) {
          const isBar = i === 1 || i === midRow || i === rows;
          const isWall = j === 1 || j === width;
          const isStar = isBar || isWall;
          steps.push({
            rowIdx: i - 1,
            colIdx: j - 1,
            iVal: i,
            jVal: j,
            phase: 'body',
            char: isStar ? '*' : ' ',
            widthExpr: '2*N - 1',
            widthVal: width,
            spacesCount: 0,
            conditionText: `bar(${isBar ? 'T' : 'F'}) || j==1(${j === 1 ? 'T' : 'F'}) || j==${width}(${j === width ? 'T' : 'F'})`,
            conditionPassed: isStar,
            codeLine: isStar ? 5 : 7,
            note: isBar
              ? `Horizontal bar row (i=${i}): print '*'`
              : isWall
                ? `Vertical wall (j=${j}): print '*'`
                : `Hollow loop interior: print space`,
          });
        }
      }
      return { gridWidth: width, rowCount: rows, steps };
    },
  },
];
