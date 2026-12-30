import { SplitterBullet } from "../sprites/circles";
import { TurretMode, BulletType, Turret } from "../sprites/turret";
import { CanvasDimensions } from "../utils/dimensions";
import { Vector } from "../utils/vector";

describe("getBullets", () => {
    const canvasDimensions: CanvasDimensions = { width: 800, height: 600 };

    describe("Single Turret Mode", () => {
        let turret: Turret = new Turret(new Vector(0, 0));
        turret.setTurretMode(TurretMode.SINGLE);

        test("Default Bullet Type", () => {
            turret.setBulletType(BulletType.DEFAULT);

            let bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(1);
            expect(bullets[0].canvasDimensions).toBe(canvasDimensions);
        });

        test("Bounce Bullet Type", () => {
            turret.setBulletType(BulletType.BOUNCE);
            
            const bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(1);
            expect(bullets[0].bounceCounter).toBe(3);
            expect(bullets[0].canvasDimensions).toBe(canvasDimensions);
        });

        test("Burst Bullet Type", () => {
            turret.setBulletType(BulletType.BURST);
            
            const bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(1);
            expect(bullets[0] instanceof SplitterBullet).toBe(true);
            expect(bullets[0].canvasDimensions).toBe(canvasDimensions);
        });
    });

    describe("Array Turret Mode", () => {
        let turret: Turret = new Turret(new Vector(0, 0));
        turret.setTurretMode(TurretMode.ARRAY);

        test("Default Bullet Type", () => {
            turret.setBulletType(BulletType.DEFAULT);

            let bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(3);
            bullets.forEach((bullet) => {
                expect(bullet.canvasDimensions).toBe(canvasDimensions);
            });
        });

        test("Bounce Bullet Type", () => {
            turret.setBulletType(BulletType.BOUNCE);
            
            const bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(3);
            bullets.forEach((bullet) => {
                expect(bullet.bounceCounter).toBe(3);
                expect(bullet.canvasDimensions).toBe(canvasDimensions);
            });
        });

        test("Burst Bullet Type", () => {
            turret.setBulletType(BulletType.BURST);
            
            const bullets = turret.getBullets(canvasDimensions);
            expect(bullets.length).toBe(3);
            bullets.forEach((bullet) => {
                expect(bullet instanceof SplitterBullet).toBe(true);
                expect(bullet.canvasDimensions).toBe(canvasDimensions);
            });
        });
    });
});
