import React, { useState } from 'react'

// Button component
const Button = ({ handleClick, text }) => {
  return <button onClick={handleClick}>{text}</button>
}

// StatisticLine component (uses "text" instead of "label")
const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

// Statistics component (uses props and required structure)
const Statistics = (props) => {
  const all = props.good + props.neutral + props.bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  const average = all === 0 ? 0:(props.good - props.bad) / all
  const positive = all === 0 ? 0: (props.good / all) * 100

  return (
    <>
    
    <table>
      <tbody>
      <StatisticLine text="good" value={props.good} />
      <StatisticLine text="neutral" value={props.neutral} />
      <StatisticLine text="bad" value={props.bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={positive + " %"} />
      </tbody>
    </table>
    
    </>
    
  )
}
const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give Feedback</h1>

      <Button handleClick={() => setGood(good + 1)} text="Good" />
      <Button handleClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button handleClick={() => setBad(bad + 1)} text="Bad" />

      <h1>Statistics</h1>

      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App