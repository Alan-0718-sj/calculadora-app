import { useState, useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  }

  function subtract(e) {
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value));
  }

  function multiply(e) {
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value));
  }

  function divide(e) {
    e.preventDefault();
    const inputValue = Number(inputRef.current.value);
    if (inputValue === 0) {
      alert("Não é possível dividir por zero!");
      return;
    }
    setResult((result) => result / inputValue);
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = "";
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="App">
      <div>
        <h1>Calculadora Simpls</h1>
      </div>
      <form>
        <p ref={resultRef}>Resultado: {result}</p>
        <input
          pattern="[0-9]"
          ref={inputRef}
          type="number"
          placeholder="Digite um número"
        />
        <button onClick={plus}>somar</button>
        <button onClick={subtract}>subtrair</button>
        <button onClick={multiply}>multiplicar</button>
        <button onClick={divide}>dividir</button>
        <button onClick={resetInput}>limpar entrada</button>
        <button onClick={resetResult}>limpar resultado</button>
      </form>
    </div>
  );
}

export default App;
