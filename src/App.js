import { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Tip Calculator 💰</h1>
      <TipCalculator />
    </div>
  );
}

function TipCalculator() {
  const [bill, setBill] = useState("");
  const [percentage1,setPercentage1] = useState(0);
  const [percentage2,setPercentage2] = useState(0);

  const tip =(bill *(percentage1 +percentage2)/ 2 / 100) ;
  
 function handleReset(){
  setBill('');
  setPercentage1(0);
  setPercentage2(0);

 }
  return (
    <div className="tip-calculator">
      <BillInput bill= {bill} onsetbill = {setBill} />
      <SelectPercentage percentage ={percentage1} onselect = {setPercentage1}>How did you like the service?</SelectPercentage>
      <SelectPercentage percentage = {percentage2} onselect = {setPercentage2}>
        How did your friend like the service?
      </SelectPercentage>

      {bill>0 && (
        <>
        <Output bill={bill} tip = {tip} />
      <Reset  onReset = {handleReset}/>
        </>
      )}
    </div>
  );
}

function BillInput({bill,onsetbill}) {
  return (
    <div className="input-group">
      <label>How much was the bill?</label>
      <input type="number" placeholder="Bill value" value={bill} onChange={(e)=>onsetbill(Number(e.target.value))} />
    </div>
  );
}

function SelectPercentage({ children,percentage,onselect }) {
  return (
    <div className="input-group">
      <label>{children}</label>
      <select value={percentage} onChange={e=>onselect(Number(e.target.value))}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was ok (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing (20%)</option>
      </select>
    </div>
  );
}

function Output({ bill, tip }) {
  return (
    <h3 className="output">
      Your Pay: ${ (bill + tip).toFixed(2) } (${bill.toFixed(2)} + ${tip.toFixed(2)} tip)
    </h3>
  );
}


function Reset({onReset}) {
  return <button  onClick={onReset} className="reset-btn">Reset</button>;
}

export default App;
