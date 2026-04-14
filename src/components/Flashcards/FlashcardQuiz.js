import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";
import "./FlashcardQuiz.css";

const FlashcardQuiz = ({ deckId, onExit }) => {
    const [cards, setCards] = useState([]);
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState(null);
    const [choices, setChoices] = useState([]);
    const [finished, setFinished] = useState(false);
    const [timeLeft, setTimeLeft] = useState(10);

    useEffect(() => {
        const fetchDeck = async () => {
            const res = await axiosGet({ url: `/api/flashcards/decks/${deckId}` });
            const shuffled = [...res.data.flashcards].sort(() => 0.5 - Math.random());
            setCards(shuffled);
        };
        fetchDeck();
    }, [deckId]);

    useEffect(() => {
        if (!cards.length || finished) return;

        // inline generateChoices logic
        const correct = cards[current];
        const others = cards
            .filter((_, idx) => idx !== current)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
        const options = [...others, correct].sort(() => 0.5 - Math.random());
        setChoices(options);

        setSelected(null);
        setTimeLeft(10);
    }, [current, cards, finished]);

    useEffect(() => {
        if (finished || selected !== null) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev === 1) {
                    clearInterval(timer);
                    setSelected(null); // or handle timeout logic here
                    if (current + 1 >= cards.length) {
                        setFinished(true);
                    } else {
                        setCurrent(current + 1);
                    }
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [selected, finished, current, cards.length]);

    const handleAnswer = (card) => {
        setSelected(card?._id);
        if (card && card._id === cards[current]._id) {
            setScore(score + 1);
        }

        setTimeout(() => {
            if (current + 1 >= cards.length) {
                setFinished(true);
            } else {
                setCurrent(current + 1);
            }
        }, 1200);
    };

    const handleRestart = () => {
        setCurrent(0);
        setScore(0);
        setFinished(false);
    };

    if (!cards.length) return <p className="text-center my-5">Loading quiz...</p>;

    return (
        <div className="container my-5 text-center">
            <h3 className="mb-4">🧪 Flashcard Quiz</h3>

            {!finished ? (
                <>
                    <div className="quiz-card mb-4 mx-auto">
                        <div className="quiz-question">
                            <h5>{cards[current].question}</h5>
                        </div>
                        <div className="quiz-options mt-3">
                            {choices.map((choice) => (
                                <button
                                    key={choice._id}
                                    className={`btn btn-outline-dark w-100 mb-2 quiz-option ${selected === choice._id
                                        ? choice._id === cards[current]._id
                                            ? "correct"
                                            : "incorrect"
                                        : ""
                                        }`}
                                    onClick={() => handleAnswer(choice)}
                                    disabled={selected !== null}
                                >
                                    {choice.answer}
                                </button>
                            ))}
                        </div>
                        <div className="text-muted small mt-2">
                            {selected === null && <span>⏱ Time Left: {timeLeft}s</span>}
                            {selected !== null && (
                                <span>
                                    {selected === cards[current]._id
                                        ? "✅ Correct!"
                                        : "❌ Incorrect!"}
                                </span>
                            )}
                        </div>
                        <p className="text-muted mt-3">
                            Question {current + 1} of {cards.length}
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <h4 className="text-success">🎉 Quiz Completed!</h4>
                    <p className="lead mt-3">
                        You scored <strong>{score}</strong> out of{" "}
                        <strong>{cards.length}</strong>
                    </p>
                    <button className="btn btn-primary me-2" onClick={handleRestart}>
                        🔁 Retry
                    </button>
                    <button className="btn btn-secondary" onClick={onExit}>
                        🔙 Back to Decks
                    </button>
                </>
            )}
        </div>
    );
};

export default FlashcardQuiz;
