import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent...',
    'Any fool can write code that a computer can understand...',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code...',
    'Programming without an extremely heavy use of console.log...',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState([0, 0, 0, 0, 0, 0, 0, 0])  

  const handleRandomAnecdote = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length)
    setSelected(randomIndex)
  }

  const handleVote = () => {
    const copy = [...votes]     
    copy[selected] += 1           
    setVotes(copy)                
  }

//  anecdote with most votes

  const maxVotes = Math.max(...votes)
  const indexOfMax = votes.indexOf(maxVotes)

  return (
    <div>
      <h2>Current Anecdote</h2>
      <p>{anecdotes[selected]}</p>
      <p>Has: {votes[selected]} Votes</p>
      <button onClick={handleVote}>Vote</button>
      <button onClick={handleRandomAnecdote}>Next Anecdote</button>

      <h2>Anecdote with Most Votes</h2>
      <p>{anecdotes[indexOfMax]}</p>
      <p>Has: {votes[indexOfMax]} Votes</p>
    </div>
  )
}

export default App