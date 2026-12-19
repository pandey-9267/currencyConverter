import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {

  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const CurrencyInfo = useCurrencyInfo(from)

  const options = Object.keys(CurrencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from) // was setFrom(from)
    setConvertedAmount(Number(amount.toFixed(3)))
    setAmount(Number(convertedAmount.toFixed(3)))
  }

  const convert = () => {
    setConvertedAmount(Number((amount * CurrencyInfo[to]).toFixed(3)))
  }


  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://videocdn.cdnpk.net/videos/0a26681f-5f73-5019-b151-f5fb9daadc98/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=5220794&w=740&q=80')`,
      }}
    >
      <div className="w-full flex">

        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-black/30 mr-15 overflow-hidden">
          <img
            src="https://www.shutterstock.com/image-illustration/bullish-usd-bearish-inr-currency-260nw-2427323377.jpg"
            alt="USD and INR currency"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>


        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-black/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert()
            }}
          >
            <div className="w-full mb-1">
              {/* From InputBox */}
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)} // was setAmount(amount)
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>

            {/* for the swap button */}
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}>
                swap
              </button>
            </div>

            <div className="w-full mt-1 mb-4">
              {/* To InputBox */}
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to} // was selectCurrency={from}
                amountDisable
              />
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default App
