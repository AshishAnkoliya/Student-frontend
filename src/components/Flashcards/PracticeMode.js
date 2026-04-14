import React, { useEffect, useState } from "react";
import { axiosGet } from "../../utils/axios";
import "./PracticeMode.css"; // Flip animations

const PracticeMode = ({ deckId, onExit }) => {
    const [cards, setCards] = useState([]);
    const [current, setCurrent] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [knownCount, setKnownCount] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const fetchDeck = async () => {
            const res = await axiosGet({ url: `/api/flashcards/decks/${deckId}` });
            const shuffled = [...res.data.flashcards].sort(() => 0.5 - Math.random());
            setCards(shuffled);
        };
        fetchDeck();
    }, [deckId]);

    const handleFlip = () => setIsFlipped(!isFlipped);

    const handleAnswer = (knewIt) => {
        if (knewIt) setKnownCount((prev) => prev + 1);
        setIsFlipped(false);
        if (current + 1 >= cards.length) {
            setFinished(true);
        } else {
            setCurrent(current + 1);
        }
    };

    const handleRestart = () => {
        setCurrent(0);
        setIsFlipped(false);
        setKnownCount(0);
        setFinished(false);
    };

    if (!cards.length) return <p className="text-center my-5">Loading cards...</p>;

    return (
        <div className="container my-5 text-center">
            <h3 className="mb-4">🎓 Practice Mode</h3>

            {!finished ? (
                <>
                    <div className="card-flip-container mx-auto my-4">
                        <div className={`flip-card ${isFlipped ? "flipped" : ""}`} onClick={handleFlip}>
                            <div className="flip-card-inner">
                                <div className="flip-card-front d-flex justify-content-center align-items-center">
                                    <h5>{cards[current].question}</h5>
                                </div>
                                <div className="flip-card-back d-flex justify-content-center align-items-center">
                                    <h5>{cards[current].answer}</h5>
                                </div>
                            </div>
                        </div>
                        <p className="text-muted mt-2">Click card to flip</p>
                    </div>

                    <div className="mt-5">
                        <div className="my-3 d-flex gap-2 justify-content-center">
                            <button className="btn btn-success" onClick={() => handleAnswer(true)}>
                                ✅ I Knew
                            </button>
                            <button className="btn btn-danger" onClick={() => handleAnswer(false)}>
                                ❌ Didn't Know
                            </button>
                        </div>
                    </div>

                    <p className="text-muted">
                        Card {current + 1} of {cards.length}
                    </p>
                </>
            ) : (
                <>
                    <h4 className="text-success">🎉 Practice Completed!</h4>
                    <p className="lead mt-3">
                        You knew <strong>{knownCount}</strong> out of{" "}
                        <strong>{cards.length}</strong> cards.
                    </p>
                    <button className="btn btn-primary me-2" onClick={handleRestart}>
                        🔁 Practice Again
                    </button>
                    <button className="btn btn-secondary" onClick={onExit}>
                        🔙 Back to Decks
                    </button>
                </>
            )}
        </div>
    );
};

export default PracticeMode;
