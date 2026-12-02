const userInput = document.querySelector("#userInput");

const category = document.querySelector("#category");

const amountInput = document.querySelector("#amountInput");

const addBtn = document.querySelector(".addBtn");
const errorMessage = document.querySelector(".errorMessage");

const expenseList = document.querySelector(".list");
const totalAmount = document.querySelector(".totalAmount");

let allExpenses = [];

const savedExpenses = localStorage.getItem("allExpenses");

if (savedExpenses !== null) {
  const savedExpensesData = JSON.parse(savedExpenses);
  allExpenses = savedExpensesData;
}

allExpenses.forEach((expense) => {
  createExpense(expense);
});

const totalAmountCal = allExpenses.reduce((acc, total) => {
  return (acc += total.amount);
}, 0);

totalAmount.innerHTML = `£${totalAmountCal.toFixed(2)}`;

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const userInputValue = userInput.value;
  const categoryValue = category.value;
  const amountInputValue = amountInput.value;

  if (
    userInputValue === "" ||
    categoryValue === "" ||
    amountInputValue === ""
  ) {
    errorMessage.innerText = "Please fill in all required fields.";

    return;
  }
  const expenseObject = {
    item: userInputValue,
    category: categoryValue,
    amount: Number(amountInputValue),
  };
  errorMessage.innerText = "";

  userInput.value = "";
  category.value = "";
  amountInput.value = "";

  allExpenses.push(expenseObject);
  createExpense(expenseObject);
  const totalAmountCal = allExpenses.reduce((acc, total) => {
    return (acc += total.amount);
  }, 0);

  totalAmount.innerHTML = `£${totalAmountCal.toFixed(2)}`;

  localStorage.setItem("allExpenses", JSON.stringify(allExpenses));
});

function createExpense(expense) {
  const li = document.createElement("li");
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.innerHTML = "Delete";

  li.classList.add("expense-item");

  li.innerHTML = `<span class = "expense-name">${
    expense.item
  } </span><span class="expense-category">${
    expense.category
  }</span> <span>£${expense.amount.toFixed(2)}</span>`;

  li.append(deleteBtn);
  expenseList.append(li);
  deleteBtn.addEventListener("click", () => {
    const index = allExpenses.indexOf(expense);
    allExpenses.splice(index, 1);
    const totalAmountCal = allExpenses.reduce((acc, total) => {
      return (acc += total.amount);
    }, 0);
    li.remove();
    totalAmount.innerHTML = `£${totalAmountCal.toFixed(2)}`;

    localStorage.setItem("allExpenses", JSON.stringify(allExpenses));
  });
}
