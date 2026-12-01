import type { CartesianPoint3D } from "./CartesianPoint3D";

export class SphericalPoint {
    constructor (public readonly radius: number, public readonly azimuth: number, public readonly polarAngle: number) {
        Object.freeze(this)
    }

    static fromCartesian (p: CartesianPoint3D): SphericalPoint {
        const radius  = Math.sqrt(Math.pow(p.x, 2) + Math.pow(p.y, 2) + Math.pow(p.z, 2));
        if (radius === 0) {
            return new SphericalPoint(0, 0, 0);
        }
        const azimuth = Math.atan2(p.y, p.x);
        const polarAngle = Math.acos(Math.min(1, Math.max(-1, p.z / radius)));
        return new SphericalPoint (radius, azimuth, polarAngle);
    }
}