function C(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) {
    r = r * (n - i + 1) / i;
  }
  return r;
}

let total = +prompt("Кількість товару в партії:");
let defective = +prompt("Кількість бракованого товару:");
let taken = +prompt("Кількість взятих навмання деталей:");
let checkedDefective = +prompt("Кількість бракованих, яку перевіряємо:");

let good = total - defective;

let P = C(defective, checkedDefective) *
        C(good, taken - checkedDefective) /
        C(total, taken);

alert("Ймовірність: " + (P * 100).toFixed(2) + "%");