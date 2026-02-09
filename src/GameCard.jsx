import React from 'react'

function GameCard({game}) {
  return (
    <div className='game-card' onClick={()=>window.open(game.link, '_blank')}>
        <img src={game.image} alt={game.title} className='game-image' />
        <h2>{game.title}</h2>
        <p className='description'> {game.description}</p>
        <p className='difficulty'>difficulty: {game.difficulty}</p>
        <a href={game.link} target="_blank" rel="noopener noreferrer">Play Now</a>

    </div>
  )
}

export default GameCard