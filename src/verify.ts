import { CartesianPoint2D } from "./models/CartesianPoint2D";
import { CartesianPoint3D } from "./models/CartesianPoint3D";
import { PolarPoint } from "./models/PolarPoint";
import { SphericalPoint } from "./models/SphericalPoint";
import { distanceSphericalArc, sphereChordDistance } from "./distance";

const EPS = 1e-9;
const fmt = (n: number) => n.toFixed(6).padStart(11);
let failed = 0;

function check(label: string, ok: boolean): void {
    if (!ok) failed++;
    console.log(`  ${ok ? "OK  " : "FAIL"} ${label}`);
}

console.log("=== 2D: Polar -> Cartesian -> Polar ===");
const polarTests = [
    new PolarPoint(5, Math.PI / 6),
    new PolarPoint(3, Math.PI / 2 + 0.4),
    new PolarPoint(7, -2.5),
    new PolarPoint(2, -0.3),
    new PolarPoint(10, 0),
];
for (const p of polarTests) {
    const c = CartesianPoint2D.fromPolar(p);
    const back = PolarPoint.fromCartesian(c);
    console.log(`  (r=${fmt(p.radius)}, θ=${fmt(p.angle)}) -> (x=${fmt(c.x)}, y=${fmt(c.y)}) -> (r=${fmt(back.radius)}, θ=${fmt(back.angle)})`);
    check("round trip", Math.abs(p.radius - back.radius) < EPS && Math.abs(p.angle - back.angle) < EPS);
}

console.log("\n=== 2D: Cartesian -> Polar -> Cartesian ===");
const cart2Tests = [
    new CartesianPoint2D(3, 4), new CartesianPoint2D(-3, 4),
    new CartesianPoint2D(-3, -4), new CartesianPoint2D(3, -4),
    new CartesianPoint2D(0, 5), new CartesianPoint2D(-5, 0),
];
for (const c of cart2Tests) {
    const p = PolarPoint.fromCartesian(c);
    const back = CartesianPoint2D.fromPolar(p);
    console.log(`  (x=${fmt(c.x)}, y=${fmt(c.y)}) -> (r=${fmt(p.radius)}, θ=${fmt(p.angle)}) -> (x=${fmt(back.x)}, y=${fmt(back.y)})`);
    check("round trip", Math.abs(c.x - back.x) < EPS && Math.abs(c.y - back.y) < EPS);
}

console.log("\n=== 3D: Spherical -> Cartesian -> Spherical ===");
const sphTests = [
    new SphericalPoint(5, Math.PI / 4, Math.PI / 3),
    new SphericalPoint(2, 2.5, 1.0),
    new SphericalPoint(8, -2.0, 2.5),
    new SphericalPoint(1, -0.5, Math.PI / 2),
    new SphericalPoint(4, 1.0, 0.2),
];
for (const p of sphTests) {
    const c = CartesianPoint3D.fromSpherical(p);
    const back = SphericalPoint.fromCartesian(c);
    console.log(`  (r=${fmt(p.radius)}, θ=${fmt(p.azimuth)}, φ=${fmt(p.polarAngle)}) -> (x=${fmt(c.x)}, y=${fmt(c.y)}, z=${fmt(c.z)}) -> (r=${fmt(back.radius)}, θ=${fmt(back.azimuth)}, φ=${fmt(back.polarAngle)})`);
    check("round trip", Math.abs(p.radius - back.radius) < EPS && Math.abs(p.azimuth - back.azimuth) < EPS && Math.abs(p.polarAngle - back.polarAngle) < EPS);
}

console.log("\n=== 3D: Cartesian -> Spherical -> Cartesian ===");
const cart3Tests = [
    new CartesianPoint3D(1, 2, 3), new CartesianPoint3D(-1, 2, -3),
    new CartesianPoint3D(-4, -5, 6), new CartesianPoint3D(2, -7, -1),
    new CartesianPoint3D(0, 0, 5),
];
for (const c of cart3Tests) {
    const p = SphericalPoint.fromCartesian(c);
    const back = CartesianPoint3D.fromSpherical(p);
    console.log(`  (x=${fmt(c.x)}, y=${fmt(c.y)}, z=${fmt(c.z)}) -> (r=${fmt(p.radius)}, θ=${fmt(p.azimuth)}, φ=${fmt(p.polarAngle)}) -> (x=${fmt(back.x)}, y=${fmt(back.y)}, z=${fmt(back.z)})`);
    check("round trip", Math.abs(c.x - back.x) < EPS && Math.abs(c.y - back.y) < EPS && Math.abs(c.z - back.z) < EPS);
}

console.log("\n=== Граничні випадки ===");
{
    const sp = SphericalPoint.fromCartesian(new CartesianPoint3D(0, 0, 0));
    check("fromCartesian(0,0,0) не дає NaN", [sp.radius, sp.azimuth, sp.polarAngle].every(Number.isFinite));
    let nan = 0;
    for (let i = 0; i < 200000; i++) {
        const q = new SphericalPoint(10, Math.random() * 6 - 3, Math.acos(Math.random() * 2 - 1));
        if (Number.isNaN(distanceSphericalArc(q, q)) || Number.isNaN(sphereChordDistance(q, q))) nan++;
    }
    check(`відстань між однаковими точками без NaN (NaN: ${nan} з 200000)`, nan === 0);
    const n = new SphericalPoint(1, 0, 0), s = new SphericalPoint(1, 0, Math.PI);
    check("дуга між полюсами = π", Math.abs(distanceSphericalArc(n, s) - Math.PI) < EPS);
}

console.log("\n=== Immutability ===");
const frozen = new CartesianPoint2D(1, 2);
let threw = false;
try { (frozen as any).x = 99; } catch { threw = true; }
check("assignment to x is rejected, value unchanged", threw && frozen.x === 1);

console.log(failed === 0 ? "\nALL CHECKS PASSED" : `\n${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);