import { useState } from "react";
import Header from "./components/Header";
import Player from "./components/Player";
import Challenge from "./components/Challenge";

const CHALLENGES = [
  { title: 'Easy', targetTime: 1, icon: '✦', description: 'A quick warm-up' },
  { title: 'Medium', targetTime: 5, icon: '◈', description: 'Find your rhythm' },
  { title: 'Hard', targetTime: 10, icon: '⌁', description: 'Trust your instinct' },
  { title: 'Insane', targetTime: 20, icon: '✧', description: 'Master of timing' },
];

function App() {
  const [playerName, setPlayerName] = useState('');

  function onSubmitPlayerName(playerName) 
  {
      setPlayerName(playerName);
  }
  
  return (<main className="game-shell">  
    <Header/>    
    <Player playerName={playerName} onSubmitName={onSubmitPlayerName}/>
    {playerName && <div className="challenge-grid">
      {CHALLENGES.map((challenge, index) => 
        <Challenge 
          key={index}
          {...challenge} 
        >

        </Challenge>)}
    </div>}
  </main>);
}

export default App;