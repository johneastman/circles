import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import {
    HighScores,
    HighScore,
    HighScoreJSON,
} from "../../components/HighScores";

test("uses a short month and two-digit day for high scores", () => {
    const date = new Date(2026, 8, 5, 14, 30, 0);
    const format = jest.spyOn(date, "toLocaleString");
    new HighScore(100, date).formatDate();

    expect(format).toHaveBeenCalledWith(
        "default",
        expect.objectContaining({ month: "short", day: "2-digit" })
    );
});

test("renders high scores with no scores", () => {
    render(
        <HighScores
            numTopScores={3}
            currentScore={0}
            isEndGame={() => {
                return false;
            }}
        />
    );

    // Header
    expect(screen.getByText("High Scores")).toBeInTheDocument();

    // High Scores
    expect(screen.getByText("No high scores")).toBeInTheDocument();
});

test("renders high scores with one score", () => {
    /**
     * If "isEndGame" returns true, it will create a score and store it in localStorage. We can then access that score by
     * retrieving it from localStorage, and use those score to compare the rendered component to the expected values
     */
    const { container } = render(
        <HighScores
            numTopScores={3}
            currentScore={0}
            isEndGame={() => {
                return true;
            }}
        />
    );

    let scores: HighScore[] = getScores();

    // Header
    expect(screen.getByText("High Scores")).toBeInTheDocument();

    let scoreTable = (
        <table className="highScoresTable">
            <tbody>
                <tr key="1">
                    <td>
                        <strong>1st</strong>
                    </td>
                    <td>0</td>
                    <td>{scores[0].formatDate()}</td>
                </tr>
            </tbody>
        </table>
    );

    let actualScoresTable = container.querySelector("table")?.outerHTML;
    let expectedScoresTable: string = renderToStaticMarkup(scoreTable);

    expect(expectedScoresTable).toEqual(actualScoresTable);
});

function getScores(): HighScore[] {
    let scores: HighScore[] = [];

    let scoreRawData = localStorage.getItem("highScores");
    if (scoreRawData != null) {
        scores = (JSON.parse(scoreRawData) as HighScoreJSON[]).map((s) => {
            let score: number = Number.parseInt(s.score);
            let date: Date = new Date(s.date);
            return new HighScore(score, date);
        });
    }
    return scores;
}
