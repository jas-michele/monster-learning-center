import { useState } from "react";
import "./OnScreenKeyboard.css";

interface OnScreenKeyboardProps {
    value: string;
    onChange: (value: string) => void;
    onDone: () => void;
    inputType?: "text" | "email" | "password";
}

const letterRows = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"],
];

export default function OnScreenKeyboard({
    value,
    onChange,
    onDone,
    inputType = "text",
}: OnScreenKeyboardProps) {
    const [shift, setShift] = useState(false);
    const [showSymbols, setShowSymbols] = useState(false);

    const symbolRows = [
        ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
        ["!", "@", "#", "$", "%", "&", "*", "(", ")"],
        ["-", "_", "+", "=", ".", "?", "/"],
    ];

    const addCharacter = (character: string) => {
        const nextCharacter = shift
            ? character.toUpperCase()
            : character;

        onChange(value + nextCharacter);

        if (shift) {
            setShift(false);
        }
    };

    const backspace = () => {
        onChange(value.slice(0, -1));
    };

    return (
        <div
            className="onscreen-keyboard"
            role="group"
            aria-label="On-screen keyboard"
        >
            {inputType === "email" && (
                <div className="keyboard-row keyboard-row--extras">
                    <button type="button" onClick={() => onChange(value + "@")}>
                        @
                    </button>

                    <button type="button" onClick={() => onChange(value + ".")}>
                        .
                    </button>

                    <button type="button" onClick={() => onChange(value + ".com")}>
                        .com
                    </button>
                </div>
            )}

            {(showSymbols ? symbolRows : letterRows).map((row, rowIndex) => (
                <div className="keyboard-row" key={rowIndex}>
                    {row.map((character) => (
                        <button
                            type="button"
                            className="keyboard-key"
                            key={character}
                            onClick={() =>
                                showSymbols
                                    ? onChange(value + character)
                                    : addCharacter(character)
                            }
                        >
                            {showSymbols
                                ? character
                                : shift
                                    ? character.toUpperCase()
                                    : character}
                        </button>
                    ))}
                </div>
            ))}

            <div className="keyboard-row keyboard-row--actions">
                {inputType === "password" && (
                    <button
                        type="button"
                        className={`keyboard-key ${showSymbols ? "keyboard-key--active" : ""
                            }`}
                        onClick={() => {
                            setShowSymbols((current) => !current);
                            setShift(false);
                        }}
                    >
                        {showSymbols ? "ABC" : "123!#"}
                    </button>
                )}

                {!showSymbols && (
                    <button
                        type="button"
                        className={`keyboard-key keyboard-key--shift ${shift ? "keyboard-key--active" : ""
                            }`}
                        onClick={() => setShift((current) => !current)}
                    >
                        Shift
                    </button>
                )}

                <button
                    type="button"
                    className="keyboard-key keyboard-key--space"
                    onClick={() => onChange(value + " ")}
                >
                    Space
                </button>

                <button
                    type="button"
                    className="keyboard-key keyboard-key--backspace"
                    onClick={backspace}
                >
                    ⌫
                </button>

                <button
                    type="button"
                    className="keyboard-key keyboard-key--done"
                    onClick={onDone}
                >
                    Done
                </button>
            </div>
        </div>
    );
}