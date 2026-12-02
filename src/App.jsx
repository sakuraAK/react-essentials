import { useEffect, useRef, useState } from 'react';
import Challenge from './components/Challenge.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Player from './components/Player.jsx';

const LEADERBOARD_STORAGE_KEY = 'precision-game-leaderboard';

const CHALLENGES = [
  { title: 'Easy', targetTime: 1, icon: '✦', description: 'A quick warm-up' },
  { title: 'Medium', targetTime: 5, icon: '◈', description: 'Find your rhythm' },
  { title: 'Hard', targetTime: 10, icon: '⌁', description: 'Trust your instinct' },
  { title: 'Insane', targetTime: 20, icon: '✧', description: 'Master of timing' },
];

function isLeaderboardEntry(entry) {
  return (
    entry !== null &&
    typeof entry === 'object' &&
    typeof entry.playerName === 'string' &&
    typeof entry.title === 'string' &&
    Number.isFinite(entry.targetTime) &&
    entry.targetTime > 0 &&
    Number.isFinite(entry.elapsed) &&
    entry.elapsed >= 0 &&
    Number.isFinite(entry.score) &&
    entry.score >= 0 &&
    entry.score <= 100
  );
}

function loadLeaderboard() {
  const savedLeaderboard = window.localStorage.getItem(LEADERBOARD_STORAGE_KEY);
  if (savedLeaderboard === null) return [];

  const parsedLeaderboard = JSON.parse(savedLeaderboard);
  if (
    !Array.isArray(parsedLeaderboard) ||
    !parsedLeaderboard.every(isLeaderboardEntry)
  ) {
    throw new Error('Saved leaderboard data has an invalid format.');
  }

  return parsedLeaderboard;
}

function App() {
  const challengeRefs = useRef([]);
  const [playerName, setPlayerName] = useState('');
  const [leaderboard, setLeaderboard] = useState(loadLeaderboard);

  useEffect(() => {
    window.localStorage.setItem(
      LEADERBOARD_STORAGE_KEY,
      JSON.stringify(leaderboard),
    );
  }, [leaderboard]);

  function recordWin({ title, targetTime, elapsed }) {
    const score = Math.round((elapsed / (targetTime * 1000)) * 100);
    const entry = { playerName, title, targetTime, elapsed, score };
    const playerKey = playerName.toLowerCase();

    setLeaderboard((currentLeaderboard) => {
      const previousBest = currentLeaderboard.find(
        (item) => item.playerName.toLowerCase() === playerKey && item.title === title,
      );

      if (previousBest && previousBest.score >= score) return currentLeaderboard;

      return [
        ...currentLeaderboard.filter(
          (item) => item.playerName.toLowerCase() !== playerKey || item.title !== title,
        ),
        entry,
      ]
        .sort((first, second) => second.score - first.score)
        .slice(0, 10);
    });
  }

  return (
    <main className="game-shell">
      <header className="hero">
        <div className="eyebrow"><span className="status-dot" /> THE PRECISION GAME</div>
        <h1>Beat the <span>clock.</span></h1>
        <p className="hero-copy">
          Start a challenge, feel the seconds pass, and stop as close to the target as you can.
        </p>
        <div className="how-to-play">
          <span className="step-number">01</span>
          <span>Choose your challenge</span>
          <span className="step-divider" />
          <span className="step-number">02</span>
          <span>Stop the clock on time</span>
        </div>
      </header>

      <Player playerName={playerName} onNameSubmit={setPlayerName} />

      {playerName && (
        <section className="challenge-section" aria-labelledby="challenge-heading">
          <div className="section-heading">
            <div>
              <p className="section-kicker">PICK YOUR PACE</p>
              <h2 id="challenge-heading">Choose a challenge</h2>
            </div>
            <span className="challenge-count">04 <span>CHALLENGES</span></span>
          </div>

          <div className="challenge-grid">
            {CHALLENGES.map((challenge, index) => (
              <Challenge
                key={challenge.title}
                {...challenge}
                index={index + 1}
                ref={(challengeRef) => {
                  challengeRefs.current[index] = challengeRef;
                }}
                onStart={() => challengeRefs.current[index]?.startTimer()}
                onStop={() => challengeRefs.current[index]?.stopTimer()}
                onWin={recordWin}
              />
            ))}
          </div>
        </section>
      )}

      <Leaderboard entries={leaderboard} />

      <footer className="page-footer">
        <span>FOCUS YOUR INSTINCTS</span>
        <span className="footer-line" />
        <span>TIME IS YOURS</span>
      </footer>
    </main>
  );
}

export default App;
