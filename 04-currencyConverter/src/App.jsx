import React, { useState } from 'react'

const EXCHANGE_RATES = {
  USD : 95,
  EUR : 110,
  GBP : 128
}
const App = () => {

  const [amount, setAmount] = useState('')
  const [convertedAmount, setConvertedAmount] = useState('')
  const [selectedCurrency, setSelectedCurrency] = useState('USD')

  function handleAmountChange(e){
    let newValue = e.target.value
    setAmount(newValue)
    const calculateConverted = newValue * EXCHANGE_RATES[selectedCurrency]

    setConvertedAmount(calculateConverted)
  }

  function handleConvertedChange(e){
    let nValue = e.target.value
    setConvertedAmount(nValue)
    const calculateOriginal = nValue / EXCHANGE_RATES[selectedCurrency]
    setAmount(calculateOriginal)
  }

  function handleCurrencyChange(e){
    let value = e.target.value
    setSelectedCurrency(value)
    setConvertedAmount(amount * EXCHANGE_RATES[value])
  }

  return (
    <div>
      <div className="amount">
        <input type="number" placeholder='Enter amount' value={amount} onChange={handleAmountChange} />
        
        <input type="number" placeholder='Converted amount' value={convertedAmount} onChange={handleConvertedChange} />

        <select value={selectedCurrency}  onChange={handleCurrencyChange}>
          <option value="USD" >USD</option>
          <option value="EUR"  >EUR</option>
          <option value="GBP"  >GBP</option>
        </select>
      </div>
    </div>
  )
}

export default App
