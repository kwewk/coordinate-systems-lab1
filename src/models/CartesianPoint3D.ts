import type { SphericalPoint } from "./SphericalPoint";

export class CartesianPoint3D {
    constructor (public readonly x: number, public readonly y: number, public readonly z: number) {
        Object.freeze(this)
    }

    static fromSpherical (p: SphericalPoint): CartesianPoint3D {
        const x = p.radius * Math.sin(p.polarAngle) * Math.cos(p.azimuth);
        const y = p.radius * Math.sin(p.polarAngle) * Math.sin(p.azimuth);
        const z = p.radius * Math.cos(p.polarAngle);
        return new CartesianPoint3D(x, y, z);
    }
}