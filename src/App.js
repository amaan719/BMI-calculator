
import './App.css';
import logo from './developer-logo.jpg';
import React, { useState } from 'react';
export default App;

function App() {

  const [weight, setWeight] = useState('0');
  const [height, setHeight] = useState('0');
  const [bmi, setBmi] = useState('');
  const [message, setMessage] = useState('');

  let calcBmi = (e) => {

    e.preventDefault();

    if (weight === 0 || height === 0) { 
      alert('Please enter a valid weight and height');
    }

    else {
      let bmi = (weight / (height * height) * 703);
      setBmi(bmi.toFixed(1));
    }

    if (bmi < 25) {
      setMessage('You are underweight.');
    }
    else if (bmi >= 25 && bmi < 30) {
      setMessage('You are a healthy weight.');
    }
    else {
      setMessage('You are overweight.');
    }
    
  }

    let reload = () => {
      window.location.reload();
    }



  return (
    <div className="App">
      <div className="container">
        <h2>BMI Calculator</h2>
        <form onSubmit={calcBmi}>
          <div className="input-weight">
            <label>Weight (ibs)</label>
            <input type="number" placeholder="Enter weight value" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div className="input-height">
            <label>Height (in)</label>
            <input type="number" placeholder="Enter height value" value={height} onChange={(e) => setHeight(e.target.value)}/>
          </div>
          <div>
            <button className='btn' type="submit">Submit</button>
            <button className='btn btn-outline' onClick={reload} type='submit'>Reload</button>
          </div>
          <div className='center'>
            <h3>Your BMI is : {bmi}</h3>
            <p>{message}</p>
          </div>
          <div className='developer-details'>
            <img className='developer-logo' src={logo} alt="developer-logo" />
            <p>Developed by : Amaan Web Tech</p>
          </div>
        </form>
      </div>
    </div>
  );
}
