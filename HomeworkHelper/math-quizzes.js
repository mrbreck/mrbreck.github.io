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
    );
})();
