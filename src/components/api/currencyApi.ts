export async function convertCurrency(from: string, to: string) {
  const res = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${from}`
  );
  const data = await res.json();

  return {
    rate: data.rates[to],
  };
}