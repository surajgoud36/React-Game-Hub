import {  } from 'react'
import GameCard from './GameCard'
import './App.css'
import { games } from './data/games'
function App() {
  

  return (
    <>
    <div className='home'>
       <h1>🎮 React Game Hub</h1>
      <p className="subtitle">
        A collection of interactive browser games built with React & Vite
      </p>
      <div className='games-grid'>
        {games.map(game=><GameCard key={game.id} game={game}/>)}
      </div>
    </div>
      
      
    </>
  )
}

export default App
