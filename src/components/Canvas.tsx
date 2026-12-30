import React from "react";
import "./Canvas.css";
import { Sprite } from "../sprites/sprite";
import { CanvasDimensions } from "../utils/dimensions";

interface CanvasProps {
    dimensions: CanvasDimensions;
    sprites: Sprite[];
    onClick: (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => void;
    onMouseMove: (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => void;
}

class Canvas extends React.Component<CanvasProps, {}> {
    htmlRef: React.RefObject<HTMLCanvasElement>;

    constructor(props: CanvasProps) {
        super(props);

        this.htmlRef = React.createRef();
    }

    render() {
        return (
            <canvas
                className="canvas"
                ref={this.htmlRef}
                width={this.props.dimensions.width}
                height={this.props.dimensions.height}
                onClick={this.props.onClick}
                onMouseMove={this.props.onMouseMove}
            ></canvas>
        );
    }

    componentDidMount(): void {
        // constantly rerender the canvas so circles are always moving on the screen
        setInterval(() => {
            this.forceUpdate();
        }, 1);
    }

    componentDidUpdate(): void {
        let canvas: HTMLCanvasElement = this.htmlRef.current!;
        let context: CanvasRenderingContext2D = canvas.getContext("2d")!;

        context.clearRect(
            0,
            0,
            this.props.dimensions.width,
            this.props.dimensions.height,
        );
        for (let s of this.props.sprites) {
            s.draw(context);
        }
    }
}

export default Canvas;
