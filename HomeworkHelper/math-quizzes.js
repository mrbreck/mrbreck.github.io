// Math practice quizzes. Problems are generated fresh on every load and
// every Reset & Randomize, so there's always new practice.
//
// Each problem's wrong answers are the specific mistakes students make
// (e.g. for 8 − (−5 + 3): 6 from forgetting that subtracting a negative
// adds, 16 from flipping only the first sign inside the parentheses), and
// every problem has worked steps shown after Check Answers.
//
// To add a quiz, push an entry below with a `generator` name from
// GENERATORS and a `count`.
(function () {
    const M = '−'; // real minus sign
    const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
    const nz = (lo, hi) => { let n; do { n = rnd(lo, hi); } while (n === 0); return n; };
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

    const fmt = n => (n < 0 ? M + Math.abs(n) : String(n));
    const par = n => (n < 0 ? `(${fmt(n)})` : fmt(n));          // (−5) when negative
    const signed = n => (n < 0 ? ` ${M} ${Math.abs(n)}` : ` + ${n}`); // " + 3" / " − 3"

    // coef·x + k, written the usual way: "3x + 15", "−x + 6", "x − 4"
    function lin(coef, k) {
        const xs = coef === 1 ? 'x' : coef === -1 ? `${M}x` : `${fmt(coef)}x`;
        return k === 0 ? xs : xs + signed(k);
    }

    // k ± x, e.g. "6 − x"
    const kx = (k, sign) => `${fmt(k)} ${sign < 0 ? M : '+'} x`;

    // Keep the first 3 distinct wrong answers; null if there aren't 3.
    function three(answer, candidates) {
        const out = [];
        for (const c of candidates) {
            if (c !== answer && !out.includes(c)) out.push(c);
            if (out.length === 3) return out;
        }
        return null;
    }

    function numeric(q, expr, ans, candidates, steps) {
        const extra = [ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10];
        const wrong = three(fmt(ans), [...candidates, ...extra].map(fmt));
        return wrong && { type: 'mc', q, expr, answer: fmt(ans), wrong, steps, noHint: true };
    }

    function symbolic(q, expr, ans, candidates, steps) {
        const wrong = three(ans, candidates);
        return wrong && { type: 'mc', q, expr, answer: ans, wrong, steps, noHint: true };
    }

    // How to add two integers, in words.
    function addRule(a, b) {
        const s = a + b;
        if (s === 0) return `${fmt(a)} and ${fmt(b)} are opposites, so they add to 0.`;
        if (a < 0 && b < 0) {
            return `Both numbers are negative: add ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(s)} and keep the negative sign.`;
        }
        if ((a < 0) !== (b < 0) && s !== 0) {
            const big = Math.abs(a) > Math.abs(b) ? a : b;
            return `Different signs: subtract ${Math.max(Math.abs(a), Math.abs(b))} ${M} ${Math.min(Math.abs(a), Math.abs(b))} = ${Math.abs(s)}, `
                + `and keep the sign of ${fmt(big)} (the number farther from zero), so the answer is ${s < 0 ? 'negative' : 'positive'}.`;
        }
        return null;
    }

    const INTEGER = {
        // −7 + 4, −6 + (−9)
        add() {
            const a = nz(-15, 15), b = nz(-15, 15);
            if ((a > 0 && b > 0) || a + b === 0) return null;
            const s = a + b;
            const rule = addRule(a, b);
            return numeric('Simplify.', `${fmt(a)} + ${par(b)}`, s,
                [-s, a - b, -(a - b)],
                [rule, `${fmt(a)} + ${par(b)} = ${fmt(s)}`].filter(Boolean));
        },
        // 5 − (−8)  — subtracting a negative
        subNeg() {
            const a = nz(-12, 12), b = -rnd(2, 12);
            const s = a - b;
            if (s === 0) return null;
            const rule = addRule(a, -b);
            return numeric('Simplify.', `${fmt(a)} ${M} ${par(b)}`, s,
                [a + b, -s, -(a + b)],
                [
                    `Subtracting a negative is the same as adding a positive: ${fmt(a)} ${M} ${par(b)} → ${fmt(a)} + ${-b}`,
                    rule,
                    `= ${fmt(s)}`,
                ].filter(Boolean));
        },
        // −4 − 9  — subtracting a positive from a negative
        subPos() {
            const a = -rnd(2, 12), b = rnd(2, 12);
            const s = a - b;
            return numeric('Simplify.', `${fmt(a)} ${M} ${b}`, s,
                [a + b, -s, -(a + b)],
                [
                    `Subtracting ${b} is the same as adding ${fmt(-b)}: ${fmt(a)} + ${par(-b)}`,
                    addRule(a, -b),
                    `= ${fmt(s)}`,
                ].filter(Boolean));
        },
        // 8 − (−5 + 3), −6 − (4 − 9)  — the sign-change problems
        parenSub() {
            const a = nz(-10, 12), b = nz(-9, 9), c = rnd(1, 9);
            const minus = Math.random() < 0.5;
            const inner = minus ? b - c : b + c;
            if (inner === 0 || (b > 0 && inner > 0)) return null; // want a negative in play
            const s = a - inner;
            const flipped = `${fmt(a)}${signed(-b)}${signed(minus ? c : -c)}`;
            return numeric('Simplify.', `${fmt(a)} ${M} (${fmt(b)} ${minus ? M : '+'} ${c})`, s,
                [
                    a + inner,                  // 8 − (−2) treated as 8 − 2
                    a - b + (minus ? -c : c),   // minus sign only flipped the first term
                    -s,
                ],
                [
                    `Parentheses first: ${fmt(b)} ${minus ? M : '+'} ${c} = ${fmt(inner)}`,
                    `Now it's ${fmt(a)} ${M} ${par(inner)}.`,
                    inner < 0
                        ? `Subtracting a negative is adding a positive: ${fmt(a)} + ${-inner} = ${fmt(s)}`
                        : `${fmt(a)} ${M} ${inner} = ${fmt(s)}`,
                    `Another way: the minus in front of the parentheses flips EVERY sign inside: ${flipped} = ${fmt(s)}`,
                ]);
        },
        // 7 + (−3 − 5)
        parenAdd() {
            const a = nz(-10, 12), b = nz(-9, 9), c = rnd(1, 9);
            const minus = Math.random() < 0.5;
            const inner = minus ? b - c : b + c;
            if (inner >= 0) return null;
            const s = a + inner;
            return numeric('Simplify.', `${fmt(a)} + (${fmt(b)} ${minus ? M : '+'} ${c})`, s,
                [a - inner, -s, a + (minus ? b + c : b - c)],
                [
                    `Parentheses first: ${fmt(b)} ${minus ? M : '+'} ${c} = ${fmt(inner)}`,
                    `Now it's ${fmt(a)} + ${par(inner)}.`,
                    addRule(a, inner),
                    `= ${fmt(s)}`,
                ].filter(Boolean));
        },
        // −4 + 7 − (−2)
        threeTerm() {
            const a = nz(-12, 12), b = nz(-12, 12), c = -rnd(2, 9);
            const s = a + b - c;
            return numeric('Simplify.', `${fmt(a)} + ${par(b)} ${M} ${par(c)}`, s,
                [a + b + c, -s, a - b - c],
                [
                    `Change subtracting a negative into adding: ${fmt(a)} + ${par(b)} + ${-c}`,
                    `Work left to right: ${fmt(a)} + ${par(b)} = ${fmt(a + b)}`,
                    `${fmt(a + b)} + ${-c} = ${fmt(s)}`,
                ]);
        },
    };

    const DISTRIBUTIVE = {
        // 3(x + 5)
        plus() {
            const a = rnd(2, 9), b = rnd(1, 12);
            return symbolic('Use the distributive property to rewrite the expression.', `${a}(x + ${b})`,
                lin(a, a * b), [lin(a, b), lin(1, a * b), lin(a, a + b)],
                [`Multiply ${a} by EACH term inside: ${a} · x + ${a} · ${b}`, `= ${lin(a, a * b)}`]);
        },
        // 4(x − 3)
        minus() {
            const a = rnd(2, 9), b = rnd(1, 12);
            return symbolic('Use the distributive property to rewrite the expression.', `${a}(x ${M} ${b})`,
                lin(a, -a * b), [lin(a, a * b), lin(a, -b), lin(1, -a * b)],
                [`Multiply ${a} by EACH term inside: ${a} · x ${M} ${a} · ${b}`, `= ${lin(a, -a * b)}`]);
        },
        // −3(x + 4)
        negPlus() {
            const a = -rnd(2, 9), b = rnd(1, 12);
            return symbolic('Use the distributive property to rewrite the expression.', `${fmt(a)}(x + ${b})`,
                lin(a, a * b), [lin(a, -a * b), lin(-a, a * b), lin(a, b)],
                [
                    `Multiply ${fmt(a)} by EACH term inside: (${fmt(a)}) · x + (${fmt(a)}) · ${b}`,
                    `Negative × positive = negative, so (${fmt(a)})(${b}) = ${fmt(a * b)}`,
                    `= ${lin(a, a * b)}`,
                ]);
        },
        // −3(x − 4)
        negMinus() {
            const a = -rnd(2, 9), b = rnd(1, 12);
            return symbolic('Use the distributive property to rewrite the expression.', `${fmt(a)}(x ${M} ${b})`,
                lin(a, -a * b), [lin(a, a * b), lin(-a, -a * b), lin(a, -b)],
                [
                    `Multiply ${fmt(a)} by EACH term inside: (${fmt(a)}) · x + (${fmt(a)}) · (${M}${b})`,
                    `Negative × negative = positive, so (${fmt(a)})(${M}${b}) = ${-a * b}`,
                    `= ${lin(a, -a * b)}`,
                ]);
        },
        // −(x − 6)
        negate() {
            const b = rnd(2, 12);
            const minus = Math.random() < 0.5;
            const ans = lin(-1, minus ? b : -b);
            return symbolic('Simplify.', `${M}(x ${minus ? M : '+'} ${b})`,
                ans, [lin(-1, minus ? -b : b), lin(1, minus ? b : -b), lin(1, minus ? -b : b)],
                [
                    `A minus sign in front of parentheses means multiply EACH term by ${M}1. It flips every sign inside.`,
                    `x becomes ${M}x, and ${minus ? `${M}${b} becomes +${b}` : `+${b} becomes ${M}${b}`}`,
                    `= ${ans}`,
                ]);
        },
        // 10 − (x + 4), 10 − (x − 4)
        subParen() {
            const c = rnd(8, 20), b = rnd(1, 7);
            const minus = Math.random() < 0.5;
            const k = minus ? c + b : c - b;
            const kWrong = minus ? c - b : c + b;
            return symbolic('Simplify.', `${c} ${M} (x ${minus ? M : '+'} ${b})`,
                kx(k, -1), [kx(kWrong, -1), kx(k, 1), kx(kWrong, 1)],
                [
                    `The minus in front of the parentheses flips EVERY sign inside: ${c} ${M} x ${minus ? '+' : M} ${b}`,
                    `Combine the numbers: ${c} ${minus ? '+' : M} ${b} = ${fmt(k)}`,
                    `= ${kx(k, -1)}`,
                ]);
        },
        // 4(x + 2) + 3x
        combine() {
            const a = rnd(2, 6), b = rnd(1, 9), c = rnd(2, 7);
            return symbolic('Simplify.', `${a}(x + ${b}) + ${c}x`,
                lin(a + c, a * b), [lin(a + c, b), lin(a, a * b + c), lin(a + c, a + b)],
                [
                    `Distribute first: ${a}(x + ${b}) = ${lin(a, a * b)}`,
                    `Now add the x terms: ${a}x + ${c}x = ${a + c}x`,
                    `= ${lin(a + c, a * b)}`,
                ]);
        },
        // 24 + 36 = 12(2 + 3)
        gcfNumbers() {
            const g = rnd(2, 12);
            let m = rnd(2, 9), n = rnd(2, 9);
            if (m === n || gcd(m, n) !== 1 || g * Math.max(m, n) > 100) return null;
            if (m > n) [m, n] = [n, m];
            const smaller = [6, 4, 3, 2].find(f => f < g && g % f === 0);
            const cands = [];
            if (smaller) cands.push(`${smaller}(${g * m / smaller} + ${g * n / smaller})`);
            cands.push(`${g}(${g * m - g} + ${g * n - g})`, `${g}(${m} + ${g * n})`, `${m}(${g} + ${g * n})`);
            return symbolic('Use the GCF and the distributive property to rewrite the sum as a product.',
                `${g * m} + ${g * n}`, `${g}(${m} + ${n})`, cands,
                [
                    `The greatest common factor of ${g * m} and ${g * n} is ${g}.`,
                    `${g * m} ÷ ${g} = ${m} and ${g * n} ÷ ${g} = ${n}`,
                    `= ${g}(${m} + ${n})`,
                ]);
        },
        // 6x + 18 = 6(x + 3)
        factorX() {
            const g = rnd(2, 9), k = rnd(2, 9);
            return symbolic('Factor out the greatest common factor.', `${g}x + ${g * k}`,
                `${g}(x + ${k})`, [`${g}(x + ${g * k})`, `${g}(x + ${g * k - g})`, `x(${g} + ${g * k})`],
                [
                    `Both terms have a factor of ${g}.`,
                    `${g}x ÷ ${g} = x and ${g * k} ÷ ${g} = ${k}`,
                    `= ${g}(x + ${k})`,
                ]);
        },
        // 7 × 23 = 7 × 20 + 7 × 3
        mental() {
            const a = rnd(3, 9), t = rnd(2, 9) * 10, u = rnd(1, 9);
            return symbolic(`Which expression uses the distributive property to find ${a} × ${t + u}?`, '',
                `${a} × ${t} + ${a} × ${u}`,
                [`${a} × ${t} + ${u}`, `${a} × ${t / 10} + ${a} × ${u}`, `${a} + ${t} + ${a} + ${u}`],
                [
                    `Break ${t + u} into ${t} + ${u}, then multiply ${a} by EACH part.`,
                    `${a} × ${t} + ${a} × ${u} = ${a * t} + ${a * u}`,
                    `= ${a * (t + u)}`,
                ]);
        },
        // −2(5 − 8)
        evaluate() {
            const a = -rnd(2, 6), b = rnd(2, 9), c = rnd(2, 12);
            if (b === c) return null;
            const s = a * (b - c);
            return numeric('Evaluate.', `${fmt(a)}(${b} ${M} ${c})`, s,
                [
                    -s,              // sign error
                    a * b + a * c,   // (−2)(5) + (−2)(8): forgot negative × negative
                    a * b - c,       // only multiplied the first number
                ],
                [
                    `Parentheses first: ${b} ${M} ${c} = ${fmt(b - c)}`,
                    `(${fmt(a)})(${fmt(b - c)}) = ${fmt(s)} — ${b - c < 0 ? 'negative × negative = positive' : 'negative × positive = negative'}`,
                    `Or distribute: (${fmt(a)})(${b}) + (${fmt(a)})(${M}${c}) = ${fmt(a * b)} + ${par(-a * c)} = ${fmt(s)}`,
                ]);
        },
    };

    // ---------- Solving one- and two-step equations ----------
    // Exact fractions, so answers like 62½ or 6⅓ come out right.
    const F = (n, d = 1) => {
        if (d < 0) { n = -n; d = -d; }
        const g = gcd(n, d) || 1;
        return { n: n / g, d: d / g };
    };
    const fadd = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
    const fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
    const fmul = (a, b) => F(a.n * b.n, a.d * b.d);
    const fdiv = (a, b) => (b.n === 0 ? null : F(a.n * b.d, a.d * b.n));
    const fneg = a => F(-a.n, a.d);

    // Fractions are written {n/d}; the page draws them stacked (numerator
    // over a bar over denominator). Mixed numbers: 62{1/2}. Negative: −{3/4}.
    const frac = (n, d) => `{${n}/${d}}`;
    function fmtF(f) {
        if (!f) return null;
        const n = Math.abs(f.n), whole = Math.floor(n / f.d), rem = n % f.d;
        const s = rem ? `${whole || ''}${frac(rem, f.d)}` : String(whole);
        return (f.n < 0 ? M : '') + s;
    }

    // Steps for a/b × c/d the way it's done in class: cross-cancel the
    // diagonals, then multiply straight across. Inputs are in lowest terms,
    // so the result is too.
    function crossCancel(a, b, c, d) {
        const g1 = gcd(a, d), g2 = gcd(b, c);
        const lines = [];
        if (g1 > 1) lines.push(`Cross-cancel ${a} and ${d}: both divide by ${g1}, so ${a} → ${a / g1} and ${d} → ${d / g1}`);
        if (g2 > 1) lines.push(`Cross-cancel ${b} and ${c}: both divide by ${g2}, so ${b} → ${b / g2} and ${c} → ${c / g2}`);
        const A = a / g1, B = b / g2, C = c / g2, D = d / g1;
        const top = A * C, bot = B * D;
        const across = bot === 1 ? String(top) : frac(top, bot);
        const mixed = bot !== 1 && top > bot ? ` = ${fmtF(F(top, bot))}` : '';
        lines.push(`Multiply straight across: ${frac(A, B)} × ${frac(C, D)} = ${across}${mixed}`);
        return lines;
    }
    // tenths as integers: 21 -> "2.1", -5 -> "−0.5", 30 -> "3"
    const fmtT = v => (v < 0 ? M : '') + (Math.abs(v) / 10).toFixed(1).replace(/\.0$/, '');

    const LETTERS = ['x', 'n', 'a', 'p', 'm', 'c', 'w', 't', 'y', 'k'];

    // Build a "Solve." item. Answer/candidates are already-formatted
    // strings; nulls (values with no neat form) are skipped.
    function solveItem(v, expr, ans, candidates, fallback, steps) {
        if (ans == null) return null;
        const wrong = three(ans, [...candidates, ...fallback].filter(c => c != null));
        if (!wrong) return null;
        return {
            type: 'mc', q: 'Solve.', expr,
            answer: `${v} = ${ans}`, wrong: wrong.map(w => `${v} = ${w}`),
            steps, noHint: true,
        };
    }
    const near = f => [1, -1, 2, -2].map(d => fmtF(fadd(f, F(d))));

    // Write "8 + w" or "w + 8" style terms with a real minus sign.
    const plusTerm = (term, k) => (k < 0 ? `${term} ${M} ${-k}` : `${term} + ${k}`);

    const EQUATIONS = {
        // 8x = 56, 121 = 11a, 8a = 12 (answer 1½)
        mulOne() {
            const v = pick(LETTERS);
            let a, b;
            if (Math.random() < 0.3) {
                a = pick([2, 4, 8, 3, 6, 5]); b = rnd(a + 1, 40);
                if (b % a === 0) return null;
            } else {
                a = rnd(2, 12); b = a * rnd(2, 12);
            }
            const ans = F(b, a);
            const flip = Math.random() < 0.3;
            const expr = flip ? `${b} = ${a}${v}` : `${a}${v} = ${b}`;
            const work = ans.d === 1
                ? [`Undo it: divide both sides by ${a}.`, `${v} = ${b} ÷ ${a} = ${fmtF(ans)}`]
                : [
                    `Undo it: divide both sides by ${a}, which is the same as multiplying by ${frac(1, a)}.`,
                    `${v} = ${frac(b, 1)} × ${frac(1, a)}`,
                    ...crossCancel(b, 1, 1, a),
                ];
            return solveItem(v, expr, fmtF(ans),
                [fmtF(F(a, b)), fmtF(F(b - a)), fmtF(F(a * b))], near(ans),
                [
                    `What is done to ${v}? It is multiplied by ${a}.`,
                    ...work,
                    `Check: ${a} × ${fmtF(ans)} = ${b} ✓`,
                ]);
        },
        // a/5 = 12, 4 = a/3
        divOne() {
            const v = pick(LETTERS);
            const a = rnd(2, 12), b = rnd(2, 15);
            const ans = F(a * b);
            const flip = Math.random() < 0.3;
            const expr = flip ? `${b} = ${v}/${a}` : `${v}/${a} = ${b}`;
            return solveItem(v, expr, fmtF(ans),
                [fmtF(F(b, a)), fmtF(F(b - a)), fmtF(F(b + a))], near(ans),
                [
                    `What is done to ${v}? It is divided by ${a}.`,
                    `Undo it: multiply both sides by ${frac(a, 1)}. On the left, the ${a}s cancel.`,
                    `${v} = ${b} × ${a} = ${fmtF(ans)}`,
                    `Check: ${fmtF(ans)} ÷ ${a} = ${b} ✓`,
                ]);
        },
        // n + 9 = 4, n − 6 = 15
        addSubOne() {
            const v = pick(LETTERS);
            const k = nz(-15, 20), c = rnd(-10, 30);
            const ans = c - k;
            if (k === 0 || ans === 0) return null;
            const expr = `${plusTerm(v, k)} = ${fmt(c)}`;
            const undo = k > 0 ? `subtract ${k} from` : `add ${-k} to`;
            return solveItem(v, expr, fmt(ans),
                [fmt(c + k), fmt(-ans), fmt(-(c + k))], near(F(ans)),
                [
                    `What is done to ${v}? ${k > 0 ? `${k} is added` : `${-k} is subtracted`}.`,
                    `Undo it: ${undo} both sides.`,
                    `${v} = ${fmt(c)} ${k > 0 ? M : '+'} ${Math.abs(k)} = ${fmt(ans)}`,
                    `Check: ${fmt(ans)} ${k > 0 ? '+' : M} ${Math.abs(k)} = ${fmt(c)} ✓`,
                ]);
        },
        // t − 2.1 = 0, y + 1.5 = 4.2  (decimals, in tenths)
        decimalOne() {
            const v = pick(LETTERS);
            const k = nz(-60, 60), c = rnd(0, 80);
            if (k % 10 === 0) return null; // keep it a real decimal
            const ans = c - k;
            const plusNeg = k < 0 && Math.random() < 0.5; // written like t + (−2.1) = 0
            const expr = plusNeg
                ? `${v} + (${fmtT(k)}) = ${fmtT(c)}`
                : `${v} ${k < 0 ? M : '+'} ${fmtT(Math.abs(k))} = ${fmtT(c)}`;
            return solveItem(v, expr, fmtT(ans),
                [fmtT(c + k), fmtT(-ans), fmtT(ans + 10), fmtT(ans - 1)], [fmtT(ans + 1), fmtT(ans - 10)],
                [
                    plusNeg
                        ? `Adding ${fmtT(k)} is the same as subtracting ${fmtT(-k)}.`
                        : `What is done to ${v}? ${fmtT(Math.abs(k))} is ${k < 0 ? 'subtracted' : 'added'}.`,
                    `Undo it: ${k < 0 ? 'add' : 'subtract'} ${fmtT(Math.abs(k))} ${k < 0 ? 'to' : 'from'} both sides.`,
                    `${v} = ${fmtT(c)} ${k < 0 ? '+' : M} ${fmtT(Math.abs(k))} = ${fmtT(ans)}`,
                    `Check: ${fmtT(ans)} ${k < 0 ? M : '+'} ${fmtT(Math.abs(k))} = ${fmtT(c)} ✓`,
                ]);
        },
        // ½ + n = ¾
        fractionOne() {
            const v = pick(LETTERS);
            const fam = pick([[2, 4, 8], [2, 3, 6]]);
            const p = F(rnd(1, 7), pick(fam)), q = F(rnd(1, 7), pick(fam));
            if (p.n >= p.d || q.n >= q.d) return null; // proper fractions only
            const ans = fsub(q, p);
            if (ans.n <= 0) return null;
            const sP = fmtF(p), sQ = fmtF(q);
            // classic slip: subtract tops and bottoms (¾ − ½ "=" 2/2)
            const topsBottoms = q.d !== p.d ? fmtF(F(Math.abs(q.n - p.n), Math.abs(q.d - p.d))) : null;
            const lcd = (p.d * q.d) / gcd(p.d, q.d);
            return solveItem(v, `${sP} + ${v} = ${sQ}`, fmtF(ans),
                [fmtF(fadd(q, p)), topsBottoms, fmtF(fsub(p, q))],
                [fmtF(fadd(ans, F(1, ans.d))), fmtF(fadd(ans, F(1, 2))), fmtF(fmul(ans, F(2)))],
                [
                    `What is done to ${v}? ${sP} is added.`,
                    `Undo it: subtract ${sP} from both sides: ${v} = ${sQ} ${M} ${sP}`,
                    `Use a common denominator (${lcd}): ${q.n * lcd / q.d}/${lcd} ${M} ${p.n * lcd / p.d}/${lcd} = ${q.n * lcd / q.d - p.n * lcd / p.d}/${lcd}`
                        + (ans.d !== lcd ? ` = ${fmtF(ans)} (simplified)` : ''),
                    `Check: ${sP} + ${fmtF(ans)} = ${sQ} ✓`,
                ]);
        },
        // (2/5)a = 25 -> 62½;  (3/4)x = 12 -> cross-cancel 12 and 3 -> 16
        fracCoef() {
            const v = pick(LETTERS);
            const c = F(...pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 2], [1, 3], [1, 4],
                [3, 8], [5, 8], [5, 6], [2, 7], [4, 7], [3, 10], [4, 9]]));
            // Most of the time the number shares a factor with the top, so it cross-cancels.
            const b = Math.random() < 0.7 && c.n > 1 ? c.n * rnd(1, 9) : rnd(2, 30);
            if (b < 2) return null;
            const ans = fdiv(F(b), c);
            const sc = fmtF(c);
            return solveItem(v, `${sc}${v} = ${b}`, fmtF(ans),
                [fmtF(fmul(F(b), c)), fmtF(F(b * c.d)), fmtF(F(b * c.n))], near(ans),
                [
                    `What is done to ${v}? It is multiplied by ${sc}.`,
                    `Undo it: multiply both sides by the reciprocal (flip it): ${frac(c.d, c.n)}`,
                    `${v} = ${frac(b, 1)} × ${frac(c.d, c.n)}`,
                    ...crossCancel(b, 1, c.d, c.n),
                    `Check: ${sc} × ${fmtF(ans)} = ${b} ✓`,
                ]);
        },
        // (2/3)x = 4/9 -> flip, cross-cancel both diagonals -> 2/3
        fracBoth() {
            const v = pick(LETTERS);
            const c = F(rnd(1, 9), rnd(2, 10)), r = F(rnd(1, 11), rnd(2, 12));
            if (c.n >= c.d || r.n >= r.d) return null; // proper fractions
            if (gcd(r.n, c.n) === 1 && gcd(r.d, c.d) === 1) return null; // must have something to cancel
            if (r.n === c.n && r.d === c.d) return null; // (7/10)w = 7/10 is too easy
            const ans = fdiv(r, c);
            const sc = fmtF(c), sr = fmtF(r);
            return solveItem(v, `${sc}${v} = ${sr}`, fmtF(ans),
                [
                    fmtF(fmul(r, c)),           // multiplied by the fraction instead of flipping
                    fmtF(fdiv(c, r)),           // flipped the wrong fraction
                    fmtF(F(r.n * c.d, r.d)),    // only used the bottom of the reciprocal
                ],
                [fmtF(fadd(ans, F(1))), fmtF(fmul(ans, F(2))), fmtF(fadd(ans, F(1, ans.d)))],
                [
                    `What is done to ${v}? It is multiplied by ${sc}.`,
                    `Undo it: multiply both sides by the reciprocal (flip it): ${frac(c.d, c.n)}`,
                    `${v} = ${frac(r.n, r.d)} × ${frac(c.d, c.n)}`,
                    ...crossCancel(r.n, r.d, c.d, c.n),
                    `Check: ${sc} × ${fmtF(ans)} = ${sr} ✓`,
                ]);
        },
        // 9c + 1 = 10, 6 + 4x = 34, 4p − 3 = 17, 8 = 3a − 4
        twoStepMul() {
            const v = pick(LETTERS);
            const a = rnd(2, 9), ans = Math.random() < 0.2 ? -rnd(1, 9) : rnd(1, 12), b = nz(-15, 15);
            const c = a * ans + b;
            const form = pick(['ax+b', 'ax+b', 'b+ax', 'c=ax+b']);
            const left = form === 'b+ax' && b > 0 ? `${b} + ${a}${v}` : plusTerm(`${a}${v}`, b);
            const expr = form === 'c=ax+b' ? `${fmt(c)} = ${left}` : `${left} = ${fmt(c)}`;
            const undo = b > 0 ? `subtract ${b} from` : `add ${-b} to`;
            return solveItem(v, expr, fmt(ans),
                [fmtF(F(c - b)), fmtF(F(c + b, a)), fmt(-ans)], near(F(ans)),
                [
                    `Undo adding or subtracting first: ${undo} both sides.`,
                    `${a}${v} = ${fmt(c - b)}`,
                    `Then undo the multiplying: divide both sides by ${a}.`,
                    `${v} = ${fmt(c - b)} ÷ ${a} = ${fmt(ans)}`,
                    `Check: ${a}(${fmt(ans)})${b < 0 ? ` ${M} ${-b}` : ` + ${b}`} = ${fmt(c)} ✓`,
                ]);
        },
        // m/5 + 9 = 11, 2 = x/4 − 4
        twoStepDiv() {
            const v = pick(LETTERS);
            const a = rnd(2, 9), q = rnd(1, 12), b = nz(-12, 12);
            const c = q + b, ans = q * a;
            const flip = Math.random() < 0.3;
            const left = plusTerm(`${v}/${a}`, b);
            const expr = flip ? `${fmt(c)} = ${left}` : `${left} = ${fmt(c)}`;
            const undo = b > 0 ? `subtract ${b} from` : `add ${-b} to`;
            return solveItem(v, expr, fmt(ans),
                [fmtF(F(c - b, a)), fmt(c * a - b), fmt((c + b) * a), fmt(c - b)], near(F(ans)),
                [
                    `Undo adding or subtracting first: ${undo} both sides.`,
                    `${v}/${a} = ${fmt(q)}`,
                    `Then undo the dividing: multiply both sides by ${frac(a, 1)}. The ${a}s cancel.`,
                    `${v} = ${fmt(q)} × ${a} = ${fmt(ans)}`,
                    `Check: ${fmt(ans)} ÷ ${a}${b < 0 ? ` ${M} ${-b}` : ` + ${b}`} = ${fmt(c)} ✓`,
                ]);
        },
        // (a + 4)/5 = 7, (n − 31)/4 = 2
        groupDiv() {
            const v = pick(LETTERS);
            const a = rnd(2, 8), c = rnd(2, 12), b = nz(-35, 15);
            const ans = c * a - b;
            if (ans <= 0) return null;
            const left = `(${plusTerm(v, b)})/${a}`;
            const expr = Math.random() < 0.3 ? `${c} = ${left}` : `${left} = ${c}`;
            const undo = b > 0 ? `subtract ${b} from` : `add ${-b} to`;
            return solveItem(v, expr, fmt(ans),
                [fmt(c * a + b), fmt((c - b) * a), fmt(c - b)], near(F(ans)),
                [
                    `The whole top (${plusTerm(v, b)}) is divided by ${a}, so undo that first: multiply both sides by ${frac(a, 1)}. The ${a}s cancel.`,
                    `${plusTerm(v, b)} = ${c * a}`,
                    `Then ${undo} both sides: ${v} = ${fmt(ans)}`,
                    `Check: (${fmt(ans)}${b < 0 ? ` ${M} ${-b}` : ` + ${b}`}) ÷ ${a} = ${c * a} ÷ ${a} = ${c} ✓`,
                ]);
        },
        // 4(n + 3) = 16
        distribute() {
            const v = pick(LETTERS);
            const a = rnd(2, 6), b = nz(-6, 8), k = rnd(1, 10);
            const ans = k - b;
            if (ans === 0) return null;
            const c = a * k;
            const left = `${a}(${plusTerm(v, b)})`;
            const expr = Math.random() < 0.3 ? `${c} = ${left}` : `${left} = ${c}`;
            return solveItem(v, expr, fmt(ans),
                [fmt(k + b), fmtF(F(c - b, a)), fmt(c - a * b)], near(F(ans)),
                [
                    `Distribute the ${a}: ${plusTerm(`${a}${v}`, a * b)} = ${c}`,
                    `${a * b > 0 ? `Subtract ${a * b} from` : `Add ${-a * b} to`} both sides: ${a}${v} = ${fmt(c - a * b)}`,
                    `Divide both sides by ${a}: ${v} = ${fmt(ans)}`,
                    `Another way: divide both sides by ${a} first: ${plusTerm(v, b)} = ${k}, so ${v} = ${fmt(ans)}`,
                    `Check: ${a}(${fmt(ans)}${b < 0 ? ` ${M} ${-b}` : ` + ${b}`}) = ${a} × ${k} = ${c} ✓`,
                ]);
        },
        // 2 · 9 = 8 + w, w/9 = 9 − 8, 2 · 12 = p/8, 10 + 9 = 3p
        simplifyFirst() {
            const v = pick(LETTERS);
            const kind = pick(['prodPlus', 'divDiff', 'prodDiv', 'sumMul']);
            if (kind === 'prodPlus') {
                const p = rnd(2, 9), q = rnd(2, 12), r = rnd(1, p * q - 1);
                const s = p * q, ans = s - r;
                return solveItem(v, `${p} · ${q} = ${r} + ${v}`, fmt(ans),
                    [fmt(s + r), fmt(p + q - r), fmt(r - s)], near(F(ans)),
                    [
                        `Simplify first: ${p} · ${q} = ${s}, so ${s} = ${r} + ${v}`,
                        `Undo adding ${r}: subtract ${r} from both sides.`,
                        `${v} = ${s} ${M} ${r} = ${fmt(ans)}`,
                        `Check: ${r} + ${fmt(ans)} = ${s} ✓`,
                    ]);
            }
            if (kind === 'divDiff') {
                const a = rnd(2, 9), q = rnd(1, 8), p = q + rnd(1, 9);
                const d = p - q, ans = a * d;
                return solveItem(v, `${v}/${a} = ${p} ${M} ${q}`, fmt(ans),
                    [fmtF(F(d, a)), fmt(a * p - q), fmt(d)], near(F(ans)),
                    [
                        `Simplify first: ${p} ${M} ${q} = ${d}, so ${v}/${a} = ${d}`,
                        `Undo dividing by ${a}: multiply both sides by ${a}.`,
                        `${v} = ${d} × ${a} = ${fmt(ans)}`,
                        `Check: ${fmt(ans)} ÷ ${a} = ${d} ✓`,
                    ]);
            }
            if (kind === 'prodDiv') {
                const p = rnd(2, 5), q = rnd(2, 12), a = rnd(2, 9);
                const s = p * q, ans = s * a;
                return solveItem(v, `${p} · ${q} = ${v}/${a}`, fmt(ans),
                    [fmtF(F(s, a)), fmt(s + a), fmt(s - a)], near(F(ans)),
                    [
                        `Simplify first: ${p} · ${q} = ${s}, so ${s} = ${v}/${a}`,
                        `Undo dividing by ${a}: multiply both sides by ${a}.`,
                        `${v} = ${s} × ${a} = ${fmt(ans)}`,
                        `Check: ${fmt(ans)} ÷ ${a} = ${s} ✓`,
                    ]);
            }
            // sumMul: 10 + 9 = 3p  (answer can be a fraction like 6⅓)
            const a = pick([2, 3, 4, 5, 6, 8]), p = rnd(2, 15), q = rnd(2, 15);
            const s = p + q, ans = F(s, a);
            return solveItem(v, `${p} + ${q} = ${a}${v}`, fmtF(ans),
                [fmt(s * a), fmt(s - a), fmtF(F(a, s))], near(ans),
                [
                    `Simplify first: ${p} + ${q} = ${s}, so ${s} = ${a}${v}`,
                    `Undo multiplying by ${a}: divide both sides by ${a}.`,
                    `${v} = ${s} ÷ ${a} = ${fmtF(ans)}`,
                    `Check: ${a} × ${fmtF(ans)} = ${s} ✓`,
                ]);
        },
    };

    // Problem mixes for each quiz (heavier on the sign-change problems).
    const PLANS = {
        integers: [
            [INTEGER.add, 2], [INTEGER.subNeg, 3], [INTEGER.subPos, 1],
            [INTEGER.parenSub, 4], [INTEGER.parenAdd, 1], [INTEGER.threeTerm, 1],
        ],
        distributive: [
            [DISTRIBUTIVE.plus, 1], [DISTRIBUTIVE.minus, 1], [DISTRIBUTIVE.negPlus, 1],
            [DISTRIBUTIVE.negMinus, 1], [DISTRIBUTIVE.negate, 1], [DISTRIBUTIVE.subParen, 2],
            [DISTRIBUTIVE.combine, 1], [DISTRIBUTIVE.gcfNumbers, 1], [DISTRIBUTIVE.factorX, 1],
            [DISTRIBUTIVE.mental, 1], [DISTRIBUTIVE.evaluate, 1],
        ],
        equations: [
            [EQUATIONS.mulOne, 1], [EQUATIONS.divOne, 1], [EQUATIONS.addSubOne, 1],
            [EQUATIONS.decimalOne, 1], [EQUATIONS.fractionOne, 1],
            [EQUATIONS.fracCoef, 2], [EQUATIONS.fracBoth, 2],          // cross-cancel
            [EQUATIONS.twoStepMul, 2], [EQUATIONS.twoStepDiv, 1],
            [EQUATIONS.groupDiv, 2], [EQUATIONS.distribute, 2],        // parentheses
            [EQUATIONS.simplifyFirst, 2],
        ],
    };

    function generate(name) {
        const items = [];
        for (const [gen, n] of PLANS[name] || []) {
            const seen = new Set();
            for (let made = 0, tries = 0; made < n && tries < 200; tries++) {
                const item = gen();
                if (!item || seen.has(item.expr + item.q)) continue; // retry odd draws/duplicates
                seen.add(item.expr + item.q);
                items.push(item);
                made++;
            }
        }
        return items;
    }

    window.HOMEWORK_HELPER_MATH = { generate };

    const lists = window.HOMEWORK_HELPER_VOCAB_LISTS || (window.HOMEWORK_HELPER_VOCAB_LISTS = []);
    lists.push(
        { id: 'math-integers', subject: 'Math', title: 'Adding & Subtracting Integers', generator: 'integers', count: 12 },
        { id: 'math-distributive', subject: 'Math', title: 'Distributive Property', generator: 'distributive', count: 12 },
        { id: 'math-equations', subject: 'Math', title: 'One- & Two-Step Equations', generator: 'equations', count: 18 },
    );
})();
