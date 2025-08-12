import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setCounter] =  useState(15)
  //userState is used to create a state variable in functional components
  //const [stateVariable, setStateVariable] = useState(initialValue)

  //let counter=15;

  const addValue = () => {
    console.log("clicked", counter);
    counter=counter + 1;
    if(counter>20)
    setCounter(counter);

  }
  const removeValue = () => {
    console.log("clicked", counter);
    counter=counter - 1;
    setCounter(counter);
  }


  return (
    <>
    <h1>chai aur react</h1>
    <h2>Counter value:{counter}</h2>

    <button
    onClick={addValue}
    >Add value{counter}</button>
    <br/>
    <button
    onClick={removeValue}
    >remove value{counter}</button>
     
    </>
  )
}

export default App
