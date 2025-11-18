const amountInput = document.querySelector('#order-amount');
const shippingSelect = document.querySelector('#shipping-type');
const calcButton = document.querySelector('#calc-btn');
const resultEl = document.querySelector('#result');

function formatPrice(value) {
  return value.toFixed(2).replace('.', ',') + ' €';
}

// petit objet qui contient les "règles" par type
const shippingRules = {
  standard: function (amount) {
    if (amount >= 50) {
      return 0;
    } else {
      return 4.99;
    }
  },
  express: function (amount) {
    if (amount >= 100) {
      return 0;
    } else {
      return 9.99;
    }
  },
  pickup: function (amount) {
    if (amount >= 30) {
      return 0;
    } else {
      return 2.99;
    }
  }
};

// version OCP
function calculateShippingCost(type, orderAmount) {
  const rule = shippingRules[type];

  if (!rule) {
    return 0; // type inconnu
  }

  return rule(orderAmount);
}

calcButton.addEventListener('click', () => {
  const type = shippingSelect.value;
  const amount = Number(amountInput.value) || 0;

  const shippingCost = calculateShippingCost(type, amount);
  resultEl.textContent =
    'Frais de livraison : ' + formatPrice(shippingCost);
});