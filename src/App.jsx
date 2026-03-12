import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useCounter from './useCounter'
function App() {
  var { count, inc, dec } = useCounter()
  return (
    <>
      <h1>count:{count}</h1>
      <button onClick={() => { inc() }}>Inc</button>
      <button onClick={() => { dec() }}>Dec</button>

    </>
  )
}

export default App
