import { useState } from 'react'
import headsIcon from './icons/heads.svg'
import tailsIcon from './icons/tails.svg'
import coinShadow from './icons/shadow.svg'
function App() {
  const [coinResult, setCoinResult] = useState("heads")

  const onButtonClick = () => {
    const result = Math.random() < 0.5 ? "heads" : "tails"
    setCoinResult(result)
  }

  return (
    <div className="body-container">
      <div className="header-title">
        <p className="kanit-heading"> Flip a Coin Game</p>
      </div>
      <div className="describe-div">
        <p className="kanit-subheading">
          Press the coin or the button to flip the coin
        </p>
      </div>
      <div className="coin-container">
        <img src={coinResult === "heads" ? headsIcon : tailsIcon} alt="Coin" className="coin-image" />
        <img src={coinShadow} alt="Coin Shadow" className="coin-shadow" />
      </div>
      <div className="result-text">
        {coinResult === "heads" ? "Heads" : "Tails"}
      </div>
        <button className="button-container" onClick={onButtonClick}>
          <span className="kanit-button">Flip a Coin</span>
        </button>
      
    </div>
  );
}

export default App;
