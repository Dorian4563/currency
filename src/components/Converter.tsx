import { useState } from "react";
import { convertCurrency } from "./api/currencyApi";
import CurrencySelect from "./CurrencySelect";

export default function Converter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    setLoading(true);
    const data = await convertCurrency(from, to);
    setResult(amount * data.rate);
    setLoading(false);
  };

  return (
    <div className="converter">
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="input"
      />

      <div className="row">
        <CurrencySelect value={from} onChange={setFrom} />
        <span className="swap">→</span>
        <CurrencySelect value={to} onChange={setTo} />
      </div>

      <button onClick={handleConvert} className="btn">
        {loading ? "Converting..." : "Convert"}
      </button>

      {result !== null && (
        <div className="result">
          {amount} {from} = <strong>{result.toFixed(2)} {to}</strong>
        </div>
      )}
    </div>
  );
}