import { useRef } from "react";

function Player({playerName, onSubmitName}) {


    const inputRef = useRef();

    function onSubmitHandler(event) {
        event.preventDefault();
        const inputValue =  inputRef.current.value;
        onSubmitName(inputValue);

    }

    if (playerName) {
        return (<div className="player-banner" aria-live="polite">
            PLAYING AS <strong>{playerName}</strong></div>);
    }


    return (<section className="player-gate" aria-labelledby="player-heading">
        <p className="player-kicker">BEFORE YOU BEGIN</p>
        <h2 id="player-heading">Who's palying?</h2> 
        <form className="player-firm" onSubmit={onSubmitHandler}>
            <label htmlFor="player-name">Your name</label>
            <div className="player-input-row">
                <input
                    id="player-name"
                    name="playerName"
                    type="text"
                    required
                    maxLength={24}
                    placeholder="Enter your name"
                    ref={inputRef}
                >
                </input>
            <button type="submit">
                Let's play <span aria-hidden="true">↗</span></button>
            </div>
        </form>
    </section>);
}

export default Player;