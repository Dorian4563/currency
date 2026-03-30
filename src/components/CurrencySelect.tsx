type Props = {
  value: string;
  onChange: (val: string) => void;
};

const currencies = ["USD", "EUR", "GBP", "XAF", "NGN"];

export default function CurrencySelect({ value, onChange }: Props) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {currencies.map((cur) => (
        <option key={cur} value={cur}>
          {cur}
        </option>
      ))}
    </select>
  );
}