import React, { useEffect, useState } from "react";
import { axiosGet, axiosPost, axiosPut, axiosDelete } from "../../utils/axios";
import FlashcardModal from "./FlashcardModal";
import PracticeMode from "./PracticeMode";
import FlashcardQuiz from "./FlashcardQuiz";

const DeckList = () => {
  const [decks, setDecks] = useState([]);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [showPractice, setShowPractice] = useState(false);
  const [deckToPractice, setDeckToPractice] = useState(null);

  const [showQuiz, setShowQuiz] = useState(false);
  const [deckToQuiz, setDeckToQuiz] = useState(null);

  const fetchDecks = async () => {
    const res = await axiosGet({ url: "/api/flashcards/decks" });
    setDecks(res.data);
  };

  useEffect(() => {
    fetchDecks();
  }, []);

  const handleAddCard = (deck) => {
    setSelectedDeck(deck);
    setSelectedCard(null);
    setShowModal(true);
  };

  const handleEditCard = (deck, card) => {
    setSelectedDeck(deck);
    setSelectedCard(card);
    setShowModal(true);
  };

  const handleDeleteCard = async (cardId) => {
    await axiosDelete({ url: `/api/flashcards/cards/${cardId}` });
    fetchDecks();
  };

  const handleSaveCard = async (cardData) => {
    if (selectedCard) {
      await axiosPut({
        url: `/api/flashcards/cards/${selectedCard._id}`,
        payload: cardData,
      });
    } else {
      await axiosPost({
        url: `/api/flashcards/decks/${selectedDeck._id}/cards`,
        payload: cardData,
      });
    }

    setShowModal(false);
    fetchDecks();
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">🧠 Flashcard Trainer</h2>
      <div className="text-center mb-4">
        <p className="text-muted">Boost memory using Q&A decks</p>
      </div>

      {/* 👉 Show PracticeMode or QuizMode if triggered */}
      {showPractice && deckToPractice ? (
        <PracticeMode
          deckId={deckToPractice}
          onExit={() => {
            setShowPractice(false);
            setDeckToPractice(null);
          }}
        />
      ) : showQuiz && deckToQuiz ? (
        <FlashcardQuiz
          deckId={deckToQuiz}
          onExit={() => {
            setShowQuiz(false);
            setDeckToQuiz(null);
          }}
        />
      ) : (
        <>
          {decks.length === 0 ? (
            <p className="text-center">No decks found.</p>
          ) : (
            decks.map((deck) => (
              <div key={deck._id} className="mb-5">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <h4>
                      📘 {deck.title}{" "}
                      <small className="text-muted">({deck.subject})</small>
                    </h4>
                  </div>
                  <div className="btn-group d-flex gap-3">
                    <button
                      className="btn btn-sm btn-dark"
                      onClick={() => handleAddCard(deck)}
                    >
                      ➕ Add Card
                    </button>
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => {
                        setDeckToPractice(deck._id);
                        setShowPractice(true);
                      }}
                    >
                      🧠 Practice
                    </button>
                    <button
                      className="btn btn-sm btn-info"
                      onClick={() => {
                        setDeckToQuiz(deck._id);
                        setShowQuiz(true);
                      }}
                    >
                      🧪 Quiz
                    </button>
                  </div>
                </div>

                <div className="row">
                  {deck.flashcards.length === 0 ? (
                    <p className="text-muted ps-3">No cards yet.</p>
                  ) : (
                    deck.flashcards.map((card) => (
                      <div key={card._id} className="col-md-4 mb-3">
                        <div className="card h-100 shadow-sm">
                          <div className="card-body">
                            <h6 className="card-title">❓ {card.question}</h6>
                            <p className="card-text">✅ {card.answer}</p>
                          </div>
                          <div className="card-footer d-flex justify-content-between">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEditCard(deck, card)}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteCard(card._id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))
          )}
        </>
      )}

      {/* Flashcard Modal */}
      {showModal && (
        <FlashcardModal
          card={selectedCard}
          onClose={() => setShowModal(false)}
          onSave={handleSaveCard}
        />
      )}
    </div>
  );
};

export default DeckList;
