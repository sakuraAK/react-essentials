import { useRef, useState } from "react";

function Challenge({title, description, targetTime, icon}) {


    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState(null);
    const startTimeRef = useRef(0);
    const intervalRef = useRef(null);

    function startTimer () {
        window.clearInterval(intervalRef.current);
        setResult(null);
        startTimeRef.current = performance.now();
        setIsRunning(true);
        intervalRef.current = window.setInterval(() => {
                const currentElapsed = performance.now() - startTimeRef.current;
                if (currentElapsed >= targetTime * 1000) {
                    finishCahllenge(currentElapsed);
                    return;
                }
        
            }, 30);
    }    

    function stopTimer() {
        console.log(intervalRef.current);
        if (!intervalRef.current) return;
        finishCahllenge(performance.now() - startTimeRef.current);
    }

    function finishCahllenge(finalElapsed) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsRunning(false);
        const won = finalElapsed <= targetTime * 1000;
        const resultVal = { won, elapsed: finalElapsed };
        setResult(resultVal);
        console.log(resultVal);
    }    

    function closeResult() {
        setResult(null);
    }

    function onClickHandler() {
        
    }

    return (<>
        <article>
        <div className="card-topline">
          <span className="card-index">0</span>
          <span className="card-icon" aria-hidden="true">{icon}</span>
        </div>
        <div className="card-content">
          <p className="card-description">{description}</p>
          <h3>{title}</h3>
          <p className="target-time">
             <span>{targetTime}</span> <span className="seconds-label">second{targetTime > 1 ? 's' : ''}</span>
          </p>
        </div>
        { isRunning ? (
            <div className="timer-control">
            <div className="timer-status" aria-live="polite">
              <span className="live-indicator" />
              Timer running
            </div>
            <button className="stop-button" onClick={stopTimer}>
              Stop timer <span aria-hidden="true">■</span>
            </button>
          </div>
        ) : 
            <button className="start-button" onClick={startTimer}>
                Start challenge <span aria-hidden="true">↗</span>
            </button>
        }
        
        </article>
    </>);
}

export default Challenge;