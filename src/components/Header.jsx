
function Header() {
  return  (
    <header className="hero">
      <div className="eyebrow"><span className="status-dot" /> THE PRECISION GAME</div>
      <h1>
        Beat the clock.
      </h1>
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
  );
}


export default Header;