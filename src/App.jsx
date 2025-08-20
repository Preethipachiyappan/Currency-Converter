import { useEffect, useState } from 'react';
import './App.css';
import currencyImg from './assets/currency.png';

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [convertedAmount, setConvertedAmount] = useState(null);

  useEffect(() => {
    if (!amount || isNaN(amount)) {
      setConvertedAmount(null);
      return;
    }

    const getExchangeRate = async () => {
      try {
        let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
        const response = await fetch(url);
        const data = await response.json();
        const rate = data.rates[toCurrency];
        setConvertedAmount((amount * rate).toFixed(2));
      } catch (error) {
        console.error("Error fetching exchange rates:", error);
      }
    };

    getExchangeRate();
  }, [amount, fromCurrency, toCurrency]);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    if (value === "" || isNaN(value)) {
      setAmount("");
      setConvertedAmount(null);
    } else {
      setAmount(Number(value));
    }
  };

  return (
    <>
      <div className="currency-converter">
        <div className="logo">
          <img src={currencyImg} alt="Currency Logo" />
        </div>
        <div className="box">
          <div className="data">
            <h1>Currency Converter</h1>

            <div className="input-container">
              <label htmlFor="amt">Amount:</label>
              <input 
                type="text" 
                id="amt"  
                value={amount} 
                onChange={handleAmountChange} 
              />
            </div>

            <div className="input-container">
              <label htmlFor="fromCurrency">From Currency:</label>
              <select 
                id="fromCurrency" 
                value={fromCurrency} 
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                <option value="USD">USD - United States Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="JPY">JPY - Japanese Yen</option>
                <option value="AUD">AUD - Australian Dollar</option>
                <option value="CAD">CAD - Canadian Dollar</option>
                <option value="CHF">CHF - Swiss Franc</option>
                <option value="CNY">CNY - Chinese Yuan</option>
                <option value="NZD">NZD - New Zealand Dollar</option>
                <option value="INR">INR - Indian Rupee</option>
                <option value="BRL">BRL - Brazilian Real</option>
              </select>
            </div>

            <div className="input-container">
              <label htmlFor="toCurrency">To Currency:</label>
              <select 
                id="toCurrency" 
                value={toCurrency} 
                onChange={(e) => setToCurrency(e.target.value)}
              >
                <option value="USD">USD - United States Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="JPY">JPY - Japanese Yen</option>
                <option value="AUD">AUD - Australian Dollar</option>
                <option value="CAD">CAD - Canadian Dollar</option>
                <option value="CHF">CHF - Swiss Franc</option>
                <option value="CNY">CNY - Chinese Yuan</option>
                <option value="NZD">NZD - New Zealand Dollar</option>
                <option value="INR">INR - Indian Rupee</option>
                <option value="BRL">BRL - Brazilian Real</option>
              </select>
            </div>

            <div className="result">
              {convertedAmount !== null ? (
                <p>{amount} {fromCurrency} = {convertedAmount} {toCurrency}</p>
              ) : (
                <p>Please enter a valid number</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
