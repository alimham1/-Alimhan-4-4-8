 const somsInput = document.getElementById("soms");
const currenciesBlock = document.getElementById("currencies");

const usdBlock = document.getElementById("usd");
const eurBlock = document.getElementById("eur");
const rubBlock = document.getElementById("rub");
const cnyBlock = document.getElementById("cny");
const kztBlock = document.getElementById("kzt");

const rates = {
  USD: 86.5,
  EUR: 92.3,
  RUB: 0.93,
  CNY: 11.9,
  KZT: 0.18
};

somsInput.addEventListener("input", () => {
  const soms = parseFloat(somsInput.value);
 
  if (!soms) {
    currenciesBlock.style.display = "none";
    return;
  }
 
  currenciesBlock.style.display = "flex";
 
  const usd = (soms / rates.USD).toFixed(2);
  const eur = (soms / rates.EUR).toFixed(2);
  const rub = (soms / rates.RUB).toFixed(2);
  const cny = (soms / rates.CNY).toFixed(2);
  const kzt = (soms / rates.KZT).toFixed(2);

  usdBlock.innerHTML = `🇺🇸 Доллары: <span>$${usd}</span>`;
  eurBlock.innerHTML = `🇪🇺 Евро: <span>€${eur}</span>`;
  rubBlock.innerHTML = `🇷🇺 Рубли: <span>₽${rub}</span>`;
  cnyBlock.innerHTML = `🇨🇳 Юани: <span>¥${cny}</span>`;
  kztBlock.innerHTML = `🇰🇿 Тенге: <span>₸${kzt}</span>`;
});

