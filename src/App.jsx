import React from "react";

import ReactDOM from "react-dom/client";

import './App.css';

import {useState} from "react";

import {useDispatch, useSelector} from "react-redux";

import {increment, decrement, reset, addByAmount} from "./counterSlice";


function App() {
  const count= useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [num , setNum] = useState("");

  return (
    <div  className="container">
      <h1>Redux Toolkit Counter APP </h1>
      <h2>Count: {count}</h2>
      <div className="btn-group">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <br /> <br />
      </div>
      <div className="add-amount">
        <input 
          type="number"
          placeholder="Enter a number"
          value={num}
          onChange={(e) => setNum(e.target.value)}
        />

        <button onClick={() => {
          dispatch(addByAmount(num));
          setNum("");
        }}>
          Add By Amount
        </button>
      </div>
.     
    </div>
  );
}

export default App;