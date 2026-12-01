import type { CartesianPoint2D } from "./CartesianPoint2D";

export class PolarPoint {
    constructor (public readonly radius: number, public readonly angle: number) {
        Object.freeze(this)
    }

    static fromCartesian (p: CartesianPoint2D): PolarPoint {
        const radius  = Math.sqrt(Math.pow(p.x, 2) + Math.pow(p.y, 2));
        const angle = Math.atan2(p.y, p.x);
        return new PolarPoint (radius, angle);
    }
}