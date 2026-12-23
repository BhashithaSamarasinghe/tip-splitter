// Pure logic with no web page code, so it is easy to test.
export function splitBill(bill, tipPercent, people) {
  if (!Number.isFinite(bill) || bill < 0) {
    throw new Error('Bill must be 0 or more');
  }
  if (!Number.isFinite(tipPercent) || tipPercent < 0) {
    throw new Error('Tip must be 0 or more');
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new Error('People must be a whole number, at least 1');
  }

  const total = bill * (1 + tipPercent / 100);
  // Round up to the next cent so the group never pays too little.
  // toFixed removes floating point noise such as 1000.0000000001.
  const perPerson = Math.ceil(Number(((total / people) * 100).toFixed(6))) / 100;

  return { total: Math.round(total * 100) / 100, perPerson };
}
