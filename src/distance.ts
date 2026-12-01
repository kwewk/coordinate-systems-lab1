import type {CartesianPoint2D} from "./models/CartesianPoint2D";
import type {CartesianPoint3D} from "./models/CartesianPoint3D";
import type {PolarPoint} from "./models/PolarPoint";
import type {SphericalPoint} from "./models/SphericalPoint";

export function euclidean2D(a: CartesianPoint2D, b: CartesianPoint2D): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;

    return Math.sqrt(dx * dx + dy * dy);
}

export function euclidean3D(a: CartesianPoint3D, b: CartesianPoint3D): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function polarDistance(a: PolarPoint, b: PolarPoint): number {
    const r1 = a.radius;
    const r2 = b.radius;
    const dAzimuth = b.angle - a.angle;
    const d2 = r1 * r1 + r2 * r2 - 2 * r1 * r2 * Math.cos(dAzimuth);

    return Math.sqrt(Math.max(0, d2));
}

export function sphereChordDistance(a: SphericalPoint, b: SphericalPoint): number {
    const r1 = a.radius;
    const r2 = b.radius;
    const azimuth1 = a.azimuth;
    const azimuth2 = b.azimuth;
    const polar1 = a.polarAngle;
    const polar2 = b.polarAngle;

    const d2 = r1 * r1 + r2 * r2 - 2 * r1 * r2 * cosineCentralAngle(polar1, polar2, azimuth1, azimuth2);

    return Math.sqrt(Math.max(0, d2));
}

export function distanceSphericalArc(a: SphericalPoint, b: SphericalPoint): number {
    const r = a.radius;
    const azimuth1 = a.azimuth;
    const azimuth2 = b.azimuth;
    const polar1 = a.polarAngle;
    const polar2 = b.polarAngle;
    const cosAngle = cosineCentralAngle(polar1, polar2, azimuth1, azimuth2);
    const centralAngle = Math.acos(Math.min(1, Math.max(-1, cosAngle)));

    return r * centralAngle;
}

export function cosineCentralAngle(polar1: number, polar2: number, azimuth1: number, azimuth2: number): number {
    return Math.sin(polar1) * Math.sin(polar2) * Math.cos(azimuth1 - azimuth2) + Math.cos(polar1) * Math.cos(polar2);
}