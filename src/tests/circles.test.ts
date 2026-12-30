import { Bullet, SplitterBullet, SplitterCircle, TargetCircle } from "../sprites/circles";
import { Color } from "../utils/color";
import { CanvasDimensions } from "../utils/dimensions";
import { Vector } from "../utils/vector";

describe("CanvasDimensions usage in circles and bullets", () => {
    const dimensions: CanvasDimensions = { width: 400, height: 300 };

    test("TargetCircle stores canvasDimensions and spawns within bounds", () => {
        const color = new Color(255, 0, 0);
        for (let i = 0; i < 20; i++) {
            const circle = new TargetCircle(dimensions, color);
            expect(circle.canvasDimensions).toBe(dimensions);
            expect(circle.pos.x).toBeGreaterThanOrEqual(circle.radius);
            expect(circle.pos.x).toBeLessThanOrEqual(dimensions.width - circle.radius);
            expect(circle.pos.y).toBeGreaterThanOrEqual(circle.radius);
            expect(circle.pos.y).toBeLessThanOrEqual(dimensions.height - circle.radius);
        }
    });

    test("TargetCircle bounces off edges defined by canvasDimensions", () => {
        const circle = new TargetCircle(dimensions, new Color(0, 255, 0), 10, new Vector(395, 150));
        circle.vel = new Vector(2, 0);

        const events = circle.checkEdges();
        expect(events).toEqual([]);
        expect(circle.pos.x).toBe(dimensions.width - circle.radius);
        expect(circle.vel.x).toBe(-2);
    });

    test("Bullet removes itself when outside canvasDimensions", () => {
        const bullet = new Bullet(dimensions, new Vector(200, 300), new Vector(200, 290));
        bullet.pos = new Vector(dimensions.width + bullet.radius + 1, 100);

        expect(bullet.isOutsideBounds()).toBe(true);
        expect(bullet.checkEdges()).toEqual([{ type: "REMOVE_BULLET", circle: bullet }]);
    });

    test("Bullet splitting a SplitterCircle propagates canvasDimensions to spawned TargetCircles", () => {
        const splitter = new SplitterCircle(dimensions, new Vector(200, 150));
        const bullet = new Bullet(dimensions, new Vector(100, 150), new Vector(170, 150));

        const events = bullet.collisionUpdate(splitter);
        const addedCircles = events
            .filter((e) => e.type === "ADD_CIRCLE")
            .map((e) => e.circle);

        expect(addedCircles).toHaveLength(2);
        addedCircles.forEach((circle) => {
            expect(circle).toBeInstanceOf(TargetCircle);
            expect(circle.canvasDimensions).toBe(dimensions);
        });
    });

    test("SplitterBullet propagates canvasDimensions to spawned Bullets", () => {
        const target = new TargetCircle(dimensions, new Color(0, 0, 255), 20, new Vector(200, 150));
        const splitterBullet = new SplitterBullet(dimensions, new Vector(200, 300), new Vector(200, 250));

        const events = splitterBullet.collisionUpdate(target);
        const addedBullets = events
            .filter((e) => e.type === "ADD_BULLET")
            .map((e) => e.circle);

        expect(addedBullets).toHaveLength(4);
        addedBullets.forEach((bullet) => {
            expect(bullet).toBeInstanceOf(Bullet);
            expect(bullet.canvasDimensions).toBe(dimensions);
        });
    });
});
