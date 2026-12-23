// Maths for the p-hacking simulator: Student's t-test and a simulated "flexible analyst".
// Simulation only. There is never a real effect: both groups come from the same population.

const LG = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

function lgamma(z: number): number {
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  const zz = z - 1;
  let x = LG[0];
  for (let i = 1; i < 9; i++) x += LG[i] / (zz + i);
  const t = zz + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x);
}

function betacf(a: number, b: number, x: number) {
  const FPMIN = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 200; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 3e-12) break;
  }
  return h;
}

/** Regularised incomplete beta function I_x(a, b). */
function ibeta(a: number, b: number, x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
}

/** Two-sided p-value for Student's t with df degrees of freedom. */
export function tP(t: number, df: number) {
  return ibeta(df / 2, 0.5, df / (df + t * t));
}

/** Two-sample t-test with pooled variance. Returns a two-sided p-value. */
export function tTest(a: number[], b: number[]) {
  const n1 = a.length;
  const n2 = b.length;
  if (n1 < 2 || n2 < 2) return 1;
  const m1 = a.reduce((s, v) => s + v, 0) / n1;
  const m2 = b.reduce((s, v) => s + v, 0) / n2;
  let ss = 0;
  for (const v of a) ss += (v - m1) ** 2;
  for (const v of b) ss += (v - m2) ** 2;
  const df = n1 + n2 - 2;
  const se = Math.sqrt((ss / df) * (1 / n1 + 1 / n2));
  if (se === 0) return 1;
  return tP((m1 - m2) / se, df);
}

export type Flex = { twoOutcomes: boolean; addPeople: boolean; dropOutliers: boolean; subgroups: boolean };
export type Person = { g: 0 | 1; woman: boolean; y1: number; y2: number };
export type Attempt = { label: string; p: number };

export const START_N = 20;
export const EXTRA_N = 10;

/** One simulated study: START_N + EXTRA_N people per group, with no true difference between groups. */
export function makeStudy(rand: () => number, gauss: (r: () => number) => number): Person[] {
  const people: Person[] = [];
  for (let i = 0; i < 2 * (START_N + EXTRA_N); i++) {
    const y1 = gauss(rand);
    // The second outcome is correlated with the first (r = 0.5), as two measures of one idea would be.
    const y2 = 0.5 * y1 + Math.sqrt(0.75) * gauss(rand);
    people.push({ g: (i % 2) as 0 | 1, woman: rand() < 0.5, y1, y2 });
  }
  return people;
}

/** Every analysis a flexible analyst could try, in order. The analyst stops at the first p < .05. */
export function attempts(study: Person[], f: Flex): Attempt[] {
  const out: Attempt[] = [];
  const sizes = f.addPeople ? [START_N, START_N + EXTRA_N] : [START_N];
  for (const n of sizes) {
    // Participants are added in pairs, one per group, so the first 2n people give n per group.
    const sample = study.slice(0, 2 * n);
    const subsets: [string, Person[]][] = [["everyone", sample]];
    if (f.subgroups) {
      subsets.push(["women only", sample.filter((p) => p.woman)]);
      subsets.push(["men only", sample.filter((p) => !p.woman)]);
    }
    const outcomes: [string, (p: Person) => number][] = [["outcome 1", (p) => p.y1]];
    if (f.twoOutcomes) {
      outcomes.push(["outcome 2", (p) => p.y2]);
      outcomes.push(["average of both", (p) => (p.y1 + p.y2) / 2]);
    }
    for (const [sl, sub] of subsets) {
      for (const [ol, get] of outcomes) {
        const trims = f.dropOutliers ? [false, true] : [false];
        for (const trim of trims) {
          let rows = sub.map((p) => ({ g: p.g, v: get(p) }));
          if (trim) {
            const m = rows.reduce((s, r) => s + r.v, 0) / rows.length;
            const sd = Math.sqrt(rows.reduce((s, r) => s + (r.v - m) ** 2, 0) / (rows.length - 1));
            rows = rows.filter((r) => Math.abs(r.v - m) <= 2 * sd);
          }
          const p = tTest(
            rows.filter((r) => r.g === 1).map((r) => r.v),
            rows.filter((r) => r.g === 0).map((r) => r.v),
          );
          out.push({ label: `${n} per group, ${sl}, ${ol}${trim ? ", outliers dropped" : ""}`, p });
        }
      }
    }
  }
  return out;
}
