import Converter from "./components/Converter";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <div className="card">
        <h1>💱 Currency Converter</h1>
        <p className="subtitle">Convert currencies in real-time</p>
        <Converter />
      </div>
    </div>
  );
}