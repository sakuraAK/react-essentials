import { useState } from 'react';

function Player({ playerName, onNameSubmit }) {
  const [nameInput, setNameInput] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const name = nameInput.trim();
    if (name) onNameSubmit(name);
  }

  if (playerName) {
    return (
      <div className="player-banner" aria-live="polite">
        <span className="status-dot" />
        PLAYING AS <strong>{playerName}</strong>
      </div>
    );
  }

  return (
    <section className="player-gate" aria-labelledby="player-heading">
      <p className="player-kicker">BEFORE YOU BEGIN</p>
      <h2 id="player-heading">Who’s playing?</h2>
      <form className="player-form" onSubmit={handleSubmit}>
        <label htmlFor="player-name">Your name</label>
        <div className="player-input-row">
          <input
            id="player-name"
            name="playerName"
            type="text"
            autoComplete="given-name"
            maxLength={24}
            placeholder="Enter your name"
            value={nameInput}
            onChange={(event) => setNameInput(event.target.value)}
            required
          />
          <button type="submit" disabled={!nameInput.trim()}>
            Let’s play <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default Player;
