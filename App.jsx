import React , {useState} from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  
  function increase(){
    setNum(num+1)
  }
  function decrease(){
    setNum(num-1)
  }
  function increaseBy5(){
    setNum(num+5)
  }
  function decreaseBy5(){
    setNum(num-5)
  }
  return (

    <div>
      <h1>{num}</h1>
      
    
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>decrease</button>
      <button onClick={increaseBy5}>Increase by 5</button>
      <button onClick={decreaseBy5}>decrease by 5</button>
</div>

    
  )
}

export default App