function Leaderboard({ entries }) {
  const rankedEntries = [...entries].sort((first, second) => second.score - first.score);

  return (
    <section className="leaderboard-section" aria-labelledby="leaderboard-heading">
      <div className="section-heading">
        <div>
          <p className="section-kicker">ACROSS ALL CHALLENGES</p>
          <h2 id="leaderboard-heading">Leaderboard</h2>
        </div>
        <span className="challenge-count">
          {String(rankedEntries.length).padStart(2, '0')} <span>BEST SCORES</span>
        </span>
      </div>

      {rankedEntries.length === 0 ? (
        <p className="leaderboard-empty">
          No scores yet. Win a challenge to earn a place on the board.
        </p>
      ) : (
        <ol className="leaderboard-list">
          {rankedEntries.map((entry, index) => (
            <li
              className="leaderboard-row"
              key={`${entry.playerName.toLowerCase()}-${entry.title}`}
            >
              <span className="leaderboard-rank">{String(index + 1).padStart(2, '0')}</span>
              <div className="leaderboard-player">
                <strong>{entry.playerName}</strong>
                <span>{entry.title} · {entry.targetTime}s challenge</span>
              </div>
              <div className="leaderboard-score">
                <strong>{entry.score}%</strong>
                <span>{(entry.elapsed / 1000).toFixed(2)}s</span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default Leaderboard;
