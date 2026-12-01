import type { PolarPoint } from "./PolarPoint";

export class CartesianPoint2D {
    constructor (public readonly x: number, public readonly y: number) {
        Object.freeze(this)
    }

    static fromPolar (p: PolarPoint): CartesianPoint2D {
        const x = p.radius * Math.cos(p.angle);
        const y = p.radius * Math.sin(p.angle);
        return new CartesianPoint2D(x, y);
    }
}