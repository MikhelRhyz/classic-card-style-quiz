const myApi = "ddfd79421f5a98386c66a0b7";
const baseCurrency = document.querySelector("#fromCurrency");
const toCurrency = document.querySelector("#toCurrency");
const submit = document.querySelector("button");
const result = document.querySelector("#result");
const amount = document.querySelector("#amount");

submit.addEventListener("click", (event) => {
  event.preventDefault();

  const currencyValue = parseFloat(amount.value);

  // Validate input
  if (isNaN(currencyValue) || amount.value.trim() === "" || currencyValue <= 0) {
    result.textContent = "⚠️ Enter a valid amount.";
    return;
  }

  // Show loading text while fetching
  result.textContent = "⏳ Converting...";

  fetch(`https://v6.exchangerate-api.com/v6/${myApi}/latest/${baseCurrency.value}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch exchange rates.");
      }
      return res.json();
    })
    .then((data) => {
      const rate = data.conversion_rates[toCurrency.value];
      const convertedAmount = (currencyValue * rate).toFixed(2);
      result.textContent = `${currencyValue} ${baseCurrency.value} = ${convertedAmount} ${toCurrency.value}`;
    })
    .catch((error) => {
      console.error(error);
      result.textContent = "❌ Error fetching exchange rate.";
    });
});
