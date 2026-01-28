let bank = [];
let odds = [];
let evens = [];

function sort(n) {
  if (n % 2 === 0) {
    evens.push(n);
  } else {
    odds.push(n);
  }
}

function NumberInput() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the bank
      <input name="newNum" type="number" />
    </label>
    <button name="add">Add number</button>
    <button name="sort">Sort 1</button>
    <button name="sortAll">Sort all</button>
  `;
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = event.submitter.name;
    const formData = new FormData($form);
    if (type === "add") {
      bank.push(Number(formData.get("newNum")));
    } else if (type === "sort") {
      sort(bank.shift());
    } else if (type === "sortAll") {
      const reps = bank.length;
      for (let i = 0; i < reps; i++) {
        sort(bank.shift());
      }
    }
    render();
  });
  return $form;
}

function NumberDisplay(nums) {
  const $disp = document.createElement("div");
  if (nums.length === 0) {
    $disp.innerHTML = "Nothing yet!";
  } else {
    $disp.innerHTML = nums.join(", ");
  }
  return $disp;
}

function NumberDisplays() {
  const $disp = document.createElement("main");
  $disp.innerHTML = `
    <h1>Bank</h1>
    <Bank></Bank>
    <h1>Odds</h1>
    <Odds></Odds>
    <h1>Evens</h1>
    <Evens></Evens>
    `;
  $disp.querySelector("Bank").replaceWith(NumberDisplay(bank));
  $disp.querySelector("Odds").replaceWith(NumberDisplay(odds));
  $disp.querySelector("Evens").replaceWith(NumberDisplay(evens));
  return $disp;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
    <NumberInput></NumberInput>
    <NumberDisplays></NumberDisplays>
  `;
  $app.querySelector("NumberInput").replaceWith(NumberInput());
  $app.querySelector("NumberDisplays").replaceWith(NumberDisplays());
}
render();
