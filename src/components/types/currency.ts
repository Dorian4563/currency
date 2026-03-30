export interface CurrencyResponse {
  base: string;
  rates: {
    [key: string]: number;
  };
}