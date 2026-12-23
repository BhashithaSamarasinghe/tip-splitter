import { splitBill } from './calc.js';

const form = document.querySelector('#form');
const result = document.querySelector('#result');

function update() {
  const data = new FormData(form);
  try {
    const { total, perPerson } = splitBill(
      Number(data.get('bill')),
      Number(data.get('tip')),
      Number(data.get('people')),
    );
    result.textContent = `Total ${total.toFixed(2)}, each person pays ${perPerson.toFixed(2)}`;
  } catch (error) {
    result.textContent = error.message;
  }
}

form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());
update();
