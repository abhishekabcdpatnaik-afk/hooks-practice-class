import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Increment from './hooks/useState/increment'
import UseStateCountryPick from './hooks/useState/useStateCountryPick'
// import useStateColourPick from './hooks/useState/useStateColourPick'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <useStateCountryPick /> */}
     <UseStateCountryPick/> 
    </>
    
    )
  }

  export default App
