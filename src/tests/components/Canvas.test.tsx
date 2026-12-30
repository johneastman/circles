import { render } from "@testing-library/react";
import Canvas from "../../components/Canvas";
import { CanvasDimensions } from "../../utils/dimensions";

test("renders canvas with provided CanvasDimensions", () => {
    jest.useFakeTimers();
    try {
        const dimensions: CanvasDimensions = { width: 400, height: 300 };
        const { container } = render(
            <Canvas
                dimensions={dimensions}
                sprites={[]}
                onClick={() => {}}
                onMouseMove={() => {}}
            />
        );

        const canvas = container.querySelector("canvas");
        expect(canvas).toBeInTheDocument();
        expect(canvas).toHaveAttribute("width", "400");
        expect(canvas).toHaveAttribute("height", "300");
    } finally {
        jest.useRealTimers();
    }
});
