import { useState } from "react";
import "./calculator.css";

function Calculator() {

  const[result , setResult] = useState('')

  const clickHandler= (e) => {
    let btnValue = e.target.innerText
    if(btnValue == '.' && result.includes('.')) return
    setResult(result + btnValue)
  }
  const clear = () => {
    setResult('')
  }
  const backSpace = () => {
    setResult(result.slice(0,-1))
  }
  const equal = ()=> {
    setResult(eval(result).toString())
  }
  
  return (
    <div className="container">
      <div className="screen" max>{result}</div>
      <div class="btns-wrap">
        <button onClick={clear} className="color twocol" >Clear</button>
        <button onClick={backSpace} className="color">C</button>
        <button onClick={clickHandler} className="color">/</button>
        <button onClick={clickHandler}>7</button>
        <button onClick={clickHandler}>8</button>
        <button onClick={clickHandler}>9</button>
        <button onClick={clickHandler} className="color">*</button>
        <button onClick={clickHandler}>4</button>
        <button onClick={clickHandler}>5</button>
        <button onClick={clickHandler}>6</button>
        <button onClick={clickHandler} className="color">-</button>
        <button onClick={clickHandler}>1</button>
        <button onClick={clickHandler}>2</button>
        <button onClick={clickHandler}>3</button>
        <button onClick={clickHandler} className="color">+</button>
        <button onClick={clickHandler}>0</button>
        <button onClick={clickHandler} >.</button>
        <button onClick={equal} className="color twocol">=</button>
      </div>
    </div>
  );
}

export default Calculator;
