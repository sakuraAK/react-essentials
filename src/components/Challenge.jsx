import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import Modal from './Modal.jsx';
import Result from './Result.jsx';

const Challenge = forwardRef(function Challenge(
  { title, targetTime, icon, description, index, onStart, onStop, onWin },
  ref,
) {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);
  const startTimeRef = useRef(0);
  const intervalRef = useRef(null);

  useEffect(() => () => window.clearInterval(intervalRef.current), []);

  function finishChallenge(finalElapsed) {
    window.clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
    const won = finalElapsed <= targetTime * 1000;
    setResult({ won, elapsed: finalElapsed });
    if (won) onWin({ title, targetTime, elapsed: finalElapsed });
  }

  useImperativeHandle(ref, () => ({
    startTimer() {
      window.clearInterval(intervalRef.current);
      setResult(null);
      startTimeRef.current = performance.now();
      setIsRunning(true);
      intervalRef.current = window.setInterval(() => {
        const currentElapsed = performance.now() - startTimeRef.current;
        if (currentElapsed >= targetTime * 1000) {
          finishChallenge(currentElapsed);
          return;
        }
      }, 30);
    },
    stopTimer() {
      if (!intervalRef.current) return;
      finishChallenge(performance.now() - startTimeRef.current);
    },
  }));

  function closeResult() {
    setResult(null);
  }

  return (
    <>
      <article className={`challenge-card challenge-${index}${isRunning ? ' is-running' : ''}`}>
        <div className="card-topline">
          <span className="card-index">0{index}</span>
          <span className="card-icon" aria-hidden="true">{icon}</span>
        </div>
        <div className="card-content">
          <p className="card-description">{description}</p>
          <h3>{title}</h3>
          <p className="target-time">
            <span>{targetTime}</span> <span className="seconds-label">second{targetTime > 1 ? 's' : ''}</span>
          </p>
        </div>

        {isRunning ? (
          <div className="timer-control">
            <div className="timer-status" aria-live="polite">
              <span className="live-indicator" />
              Timer running
            </div>
            <button className="stop-button" onClick={onStop}>
              Stop timer <span aria-hidden="true">■</span>
            </button>
          </div>
        ) : (
          <button
            className="start-button"
            onClick={onStart}
          >
            Start challenge <span aria-hidden="true">↗</span>
          </button>
        )}
      </article>

      {result && (
        <Modal onClose={closeResult} labelledBy={`result-title-${index}`}>
          <Result
            title={title}
            targetTime={targetTime}
            result={result}
            titleId={`result-title-${index}`}
            onClose={closeResult}
          />
        </Modal>
      )}
    </>
  );
});

export default Challenge;
