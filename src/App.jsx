import { useCallback, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sum from '../Sum'
import Post from './Post'

function App() {
  const [count, setCount] = useState(0);
  const [number,setnumber]=useState(0);
  // function calculateprime() {
  //   let sum = 0;

  //   for (let i = 2; i <= number; i++) {
  //     let isPrime = true;

  //     for (let j = 2; j * j <= i; j++) {
  //       if (i % j === 0) {
  //         isPrime = false;
  //         break;
  //       }
  //     }

  //     if (isPrime) {
  //       sum += i;
  //     }
  //   }

  //   return sum;
  // }
  // let toatl=useMemo(calculateprime,[number]);
  const handleclick=useCallback(()=>{
    console.log("Hello count:",count)
  },[count])
  console.log("App appeared");
  const obj=useMemo(()=>{
    return {name:"vishnu",age:"19"}
  },[])
  return (
    <>
    <h1>Counter is:{count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <h1>Current Number:{number}</h1> 
    <button onClick={()=>setnumber(number+1)}>Increment Number</button>  
    <button onClick={handleclick}>Click</button>
    <Sum number={number}></Sum>
    {/* <Post value={{name:"Vishnu" ,age:"19"}}></Post> */}
    <Post value={obj}></Post>
    </>
  )
}

export default App
