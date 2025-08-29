import { useState } from "react"

function App() {
  let [counter,setCounter]=useState(15)
  const addValue=() => {
    setCounter(counter+=1)
  }
  const decreaseValue=() => {
    setCounter(counter-=1)
  }

  return (
    <>
      <h1>count is {counter}</h1>
      <button onClick={addValue}>increase</button>
      <button onClick={decreaseValue}>decrease</button>
    </>
  )
}

export default App
