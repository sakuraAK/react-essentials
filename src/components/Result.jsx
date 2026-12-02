function Result({ title, targetTime, result, titleId, onClose }) {
  const targetProgress = Math.round((result.elapsed / (targetTime * 1000)) * 100);

  return (
    <div className="result-content">
      <div className={`result-mark${result.won ? ' result-won' : ' result-lost'}`}>
        {result.won ? '✓' : '↗'}
      </div>
      <p className="modal-kicker">{title.toUpperCase()} CHALLENGE</p>
      <h2 id={titleId}>{result.won ? 'Well timed.' : 'Time ran out.'}</h2>
      <p className="result-description">
        {result.won
          ? 'You stopped the clock before the time window closed.'
          : 'The time window closed before you stopped the clock.'}
      </p>
      <div className={`result-metrics${result.won ? '' : ' result-metrics-single'}`}>
        <div className="result-metric">
          <span>TIME ELAPSED</span>
          <strong>{(result.elapsed / 1000).toFixed(2)}<small> sec</small></strong>
        </div>
        {result.won && (
          <div className="result-metric">
            <span>TARGET PROGRESS</span>
            <strong>{targetProgress}<small>%</small></strong>
          </div>
        )}
      </div>
      <button className="modal-done" onClick={onClose}>Got it</button>
    </div>
  );
}

export default Result;
