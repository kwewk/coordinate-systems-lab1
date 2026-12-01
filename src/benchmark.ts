import { CartesianPoint2D } from "./models/CartesianPoint2D";
import { CartesianPoint3D } from "./models/CartesianPoint3D";
import { PolarPoint } from "./models/PolarPoint";
import { SphericalPoint } from "./models/SphericalPoint";
import { euclidean2D, euclidean3D, polarDistance, sphereChordDistance, distanceSphericalArc } from "./distance";

const N = 100_000;
const RUNS = 7;

function median(xs: number[]): number {
    const s = [...xs].sort((a, b) => a - b);
    const m = s.length >> 1;
    return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}

function bench<T>(name: string, pairs: [T, T][], fn: (a: T, b: T) => number) {
    const times: number[] = [];
    let checksum = 0;
    for (let run = 0; run < RUNS; run++) {
        const t0 = performance.now();
        let sum = 0;
        for (let i = 0; i < pairs.length; i++) {
            const pair = pairs[i]!;
            sum += fn(pair[0], pair[1]);
        }
        const t1 = performance.now();
        times.push(t1 - t0);
        checksum = sum;
    }
    return { name, median: median(times), min: Math.min(...times), checksum };
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

const polarPairs: [PolarPoint, PolarPoint][] = [];
for (let i = 0; i < N; i++) {
    polarPairs.push([
        new PolarPoint(rand(0, 100), rand(-Math.PI, Math.PI)),
        new PolarPoint(rand(0, 100), rand(-Math.PI, Math.PI)),
    ]);
}
const cart2Pairs: [CartesianPoint2D, CartesianPoint2D][] =
    polarPairs.map(([a, b]) => [CartesianPoint2D.fromPolar(a), CartesianPoint2D.fromPolar(b)]);

const sphPairs: [SphericalPoint, SphericalPoint][] = [];
for (let i = 0; i < N; i++) {
    const r = rand(1, 100);
    const pt = () => new SphericalPoint(r, rand(-Math.PI, Math.PI), Math.acos(rand(-1, 1)));
    sphPairs.push([pt(), pt()]);
}
const cart3Pairs: [CartesianPoint3D, CartesianPoint3D][] =
    sphPairs.map(([a, b]) => [CartesianPoint3D.fromSpherical(a), CartesianPoint3D.fromSpherical(b)]);

const results2D = [
    bench("A: Polar (law of cosines)", polarPairs, polarDistance),
    bench("B: Cartesian (Euclidean 2D)", cart2Pairs, euclidean2D),
];
const results3D = [
    bench("A: Spherical (chord)", sphPairs, sphereChordDistance),
    bench("B: Spherical (arc)", sphPairs, distanceSphericalArc),
    bench("C: Cartesian (Euclidean 3D)", cart3Pairs, euclidean3D),
];

function print(title: string, rs: ReturnType<typeof bench>[]) {
    console.log(`\n${title}  (pairs: ${N}, runs: ${RUNS})`);
    console.log("| Approach | Median, ms | Min, ms | Checksum |");
    console.log("|---|---:|---:|---:|");
    for (const r of rs) console.log(`| ${r.name} | ${r.median.toFixed(3)} | ${r.min.toFixed(3)} | ${r.checksum.toFixed(2)} |`);
    const base = rs[rs.length - 1]!.median;
    for (const r of rs) console.log(`  ${r.name}: ${(r.median / base).toFixed(2)}x vs Cartesian`);
}
console.log(`Node ${process.version}`);
print("2D benchmark", results2D);
print("3D benchmark", results3D);