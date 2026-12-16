const slider = document.querySelector('#price');

function updatePrice() {
  const price = slider.valueAsNumber;
  const savings = 199 - price;
  const dollars = '$' + (price / 100).toFixed(2);
  slider.setAttribute('aria-valuetext', dollars);
  document.querySelector('#value').value = dollars;
  document.querySelector('#gapout').value = (100 * savings / 199).toFixed(1) + '% off';
  document.querySelector('#save').textContent = 'Shoppers save ' + savings + '¢ per box.';
}

slider.addEventListener('input', updatePrice);
updatePrice();
