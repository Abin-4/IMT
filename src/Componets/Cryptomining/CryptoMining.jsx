import React, { useState, useEffect } from 'react';
import './CryptoMining.css';

const CryptoMining = () => {
  // State for calculator inputs
  const [hashRate, setHashRate] = useState(100);
  const [powerConsumption, setPowerConsumption] = useState(150);
  const [electricityCost, setElectricityCost] = useState(0.12);
  const [poolFee, setPoolFee] = useState(1);
  const [selectedCoin, setSelectedCoin] = useState('BTC');
  
  // Coin prices and mining difficulty factors
  const coinData = {
    BTC: {
      price: 116359.89,
      dailyEarningsPerTH: 0.00007,
      icon: 'fab fa-bitcoin'
    },
    ETC: {
      price: 20.32,
      dailyEarningsPerTH: 0.02,
      icon: 'fab fa-ethereum'
    },
    LTC: {
      price: 114.39,
      dailyEarningsPerTH: 0.0015,
      icon: 'fas fa-coins'
    },
    XMR: {
      price: 304.15,
      dailyEarningsPerTH: 0.0008,
      icon: 'fas fa-dollar-sign'
    }
  };
  
  // Calculate profitability based on inputs
  const calculateProfitability = () => {
    const coin = coinData[selectedCoin];
    
    const dailyRevenue = coin.dailyEarningsPerTH * hashRate * coin.price;
    const powerCostPerDay = (powerConsumption * 24 / 1000) * electricityCost;
    const dailyPoolFee = dailyRevenue * (poolFee / 100);
    const dailyProfit = dailyRevenue - dailyPoolFee - powerCostPerDay;
    const profitRatio = dailyRevenue > 0 ? (dailyProfit / dailyRevenue) * 100 : 0;
    const minedPerDay = (coin.dailyEarningsPerTH * hashRate);
    
    return {
      profitRatio: profitRatio.toFixed(1),
      dailyProfit: dailyProfit.toFixed(2),
      dailyRevenue: dailyRevenue.toFixed(2),
      dailyPoolFee: dailyPoolFee.toFixed(2),
      minedPerDay: minedPerDay.toFixed(8),
      powerCostPerDay: powerCostPerDay.toFixed(2),
      weeklyProfit: (dailyProfit * 7).toFixed(2),
      weeklyRevenue: (dailyRevenue * 7).toFixed(2),
      weeklyPoolFee: (dailyPoolFee * 7).toFixed(2),
      minedPerWeek: (minedPerDay * 7).toFixed(7),
      powerCostPerWeek: (powerCostPerDay * 7).toFixed(2),
      monthlyProfit: (dailyProfit * 30).toFixed(2),
      monthlyRevenue: (dailyRevenue * 30).toFixed(2),
      monthlyPoolFee: (dailyPoolFee * 30).toFixed(2),
      minedPerMonth: (minedPerDay * 30).toFixed(6),
      powerCostPerMonth: (powerCostPerDay * 30).toFixed(2),
      yearlyProfit: (dailyProfit * 365).toFixed(2),
      yearlyRevenue: (dailyRevenue * 365).toFixed(2),
      yearlyPoolFee: (dailyPoolFee * 365).toFixed(2),
      minedPerYear: (minedPerDay * 365).toFixed(5),
      powerCostPerYear: (powerCostPerDay * 365).toFixed(2),
    };
  };
  
  const results = calculateProfitability();

  return (
    <div className="mining-container">
      {/* Hero Section */}
      <section className="mining-hero">
        <div className="hero-background">
          <img 
            src="https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2018/07/05111645/abstract-pick-key-800x450.jpg" 
            alt="Cryptocurrency Mining Farm" 
            className="hero-image"
          />
          <div className="hero-overlay-light"></div>
        </div>
        <div className="hero-content">
          <h1>About Our Mining Company</h1>
          <p>Leading the Future of Sustainable Cryptocurrency Mining</p>
        </div>
      </section>

      <section className="mining-content">
        <div className="mining-intro">
          <h2>Our Crypto Mining Operations</h2>
          <p>
            We operate one of the world's largest cryptocurrency mining farms with over 25,000 active mining rigs.
            Our facilities are powered by renewable energy sources, ensuring sustainable and efficient mining operations.
          </p>
        </div>

        <div className="mining-stats">
          <div className="mining-stat">
            <h3>2.5%</h3>
            <p>Of global Bitcoin network hash rate</p>
          </div>
          <div className="mining-stat">
            <h3>98%</h3>
            <p>Renewable energy usage</p>
          </div>
          <div className="mining-stat">
            <h3>0.5%</h3>
            <p>Pool fees (industry lowest)</p>
          </div>
        </div>

        <div className="coins-section">
          <h2>Cryptocurrencies We Mine</h2>
          <div className="coins-grid">
            {Object.entries(coinData).map(([symbol, data]) => (
              <div key={symbol} className="coin-card">
                <div className="coin-icon">
                  <i className={data.icon}></i>
                </div>
                <h4>
                  {symbol === 'BTC' ? 'Bitcoin' : 
                   symbol === 'ETC' ? 'Ethereum Classic' : 
                   symbol === 'LTC' ? 'Litecoin' : 'Monero'}
                </h4>
                <p>
                  {symbol === 'BTC' ? 'SHA-256 Algorithm' : 
                   symbol === 'ETC' ? 'Ethash Algorithm' : 
                   symbol === 'LTC' ? 'Scrypt Algorithm' : 'RandomX Algorithm'}
                </p>
                <p>1 {symbol} = ${data.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="profit-calculator">
          <h2>Profitability Calculator</h2>
          <div className="calculator-wrapper">
            <div className="calculator-form">
              <div className="form-input">
                <label>Coin to Mine</label>
                <select 
                  value={selectedCoin} 
                  onChange={(e) => setSelectedCoin(e.target.value)}
                >
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETC">Ethereum Classic (ETC)</option>
                  <option value="LTC">Litecoin (LTC)</option>
                  <option value="XMR">Monero (XMR)</option>
                </select>
              </div>
              <div className="form-input">
                <label>Hash Rate (TH/s)</label>
                <input 
                  type="number" 
                  value={hashRate}
                  onChange={(e) => setHashRate(parseFloat(e.target.value) || 0)}
                  placeholder="Enter your hash rate" 
                />
              </div>
              <div className="form-input">
                <label>Power Consumption (W)</label>
                <input 
                  type="number" 
                  value={powerConsumption}
                  onChange={(e) => setPowerConsumption(parseFloat(e.target.value) || 0)}
                  placeholder="Enter power consumption" 
                />
              </div>
              <div className="form-input">
                <label>Electricity Cost ($/kWh)</label>
                <input 
                  type="number" 
                  value={electricityCost}
                  onChange={(e) => setElectricityCost(parseFloat(e.target.value) || 0)}
                  step="0.01"
                  placeholder="Enter electricity cost" 
                />
              </div>
              <div className="form-input">
                <label>Pool Fee (%)</label>
                <input 
                  type="number" 
                  value={poolFee}
                  onChange={(e) => setPoolFee(parseFloat(e.target.value) || 0)}
                  placeholder="Enter pool fee percentage" 
                  min="0"
                  max="100"
                />
              </div>
            </div>
            
            <div className="calculator-results">
              <div className="profit-indicator">
                <h3>PROFIT RATIO PER DAY</h3>
                <div className="profit-value">{results.profitRatio}%</div>
                <div className="profit-status">
                  {parseFloat(results.profitRatio) > 0 ? 
                    "Profitable mining" : "Not profitable at current settings"}
                </div>
              </div>
              
              <div className="results-grid">
                <div className="result-item">
                  <h4>PROFIT PER DAY</h4>
                  <div className="result-value">${results.dailyProfit}</div>
                  <div className="result-detail">Revenue: ${results.dailyRevenue}</div>
                  <div className="result-detail">Pool Fee: ${results.dailyPoolFee}</div>
                </div>
                <div className="result-item">
                  <h4>MINED PER DAY</h4>
                  <div className="result-value">{results.minedPerDay} {selectedCoin}</div>
                  <div className="result-detail">Power Cost: ${results.powerCostPerDay}</div>
                </div>
              </div>
              
              <div className="time-period">
                <h3>WEEKLY RESULTS</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <h4>PROFIT PER WEEK</h4>
                    <div className="result-value">${results.weeklyProfit}</div>
                    <div className="result-detail">Revenue: ${results.weeklyRevenue}</div>
                  </div>
                  <div className="result-item">
                    <h4>MINED PER WEEK</h4>
                    <div className="result-value">{results.minedPerWeek} {selectedCoin}</div>
                    <div className="result-detail">Power Cost: ${results.powerCostPerWeek}</div>
                  </div>
                </div>
              </div>
              
              <div className="time-period">
                <h3>MONTHLY RESULTS</h3>
                <div className="results-grid">
                  <div className="result-item">
                    <h4>PROFIT PER MONTH</h4>
                    <div className="result-value">${results.monthlyProfit}</div>
                    <div className="result-detail">Revenue: ${results.monthlyRevenue}</div>
                  </div>
                  <div className="result-item">
                    <h4>MINED PER MONTH</h4>
                    <div className="result-value">{results.minedPerMonth} {selectedCoin}</div>
                    <div className="result-detail">Power Cost: ${results.powerCostPerMonth}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="summary-cards">
            <div className="summary-item">
              <h3>ANNUAL PROFIT</h3>
              <div className="summary-value">${results.yearlyProfit}</div>
              <div className="summary-detail">Revenue: ${results.yearlyRevenue}</div>
            </div>
            <div className="summary-item">
              <h3>MINED PER YEAR</h3>
              <div className="summary-value">{results.minedPerYear} {selectedCoin}</div>
              <div className="summary-detail">Power Cost: ${results.powerCostPerYear}</div>
            </div>
            <div className="summary-item">
              <h3>HASHING POWER</h3>
              <div className="summary-value">{hashRate} TH/s</div>
              <div className="summary-detail">Network Contribution</div>
            </div>
            <div className="summary-item">
              <h3>EFFICIENCY</h3>
              <div className="summary-value">{(powerConsumption / hashRate).toFixed(2)} W/TH</div>
              <div className="summary-detail">Power Consumption</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CryptoMining;