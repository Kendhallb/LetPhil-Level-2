// Expense Tracker — your app for the whole course.
//
// Part 1 (session 6): data + functions, console only.
// Part 2 (session 9): a screen, and add / mark paid / delete.
// Part 3 (session 11): survives a refresh, and fetches live data.
//
// Start here, after session 4:
//
// Design check — answer these in a comment before writing any code.

//   1. What shape is an expense? Write one example. 
//   2. What do you want to find out about your expenses?

// Example of the shape, from the brief:
//   { label: "Internet", amount: 45, category: "home", isPaid: false }

/* ### Stage 1 — start now, after Session 4

- [x] **Design check** at the top of your file, as a comment: what shape is an expense, in plain English — and one example expense
- [x] An array of **at least 5 expenses**. Each needs at least:
  - a label (text)
  - an amount (a **number** — not `"45"`)
  - a category (text)
  - whether it's paid (a boolean)
- [x] Mix it up: some paid, some unpaid, at least 2 categories, at least one over $100
- [x] `describeExpense(expense)` — **returns** a sentence about one expense, like `Internet — $45 (home, unpaid)`
- [x] `getPriority(expense)` — **returns** a label using `if` / `else if`: `"Paid"` for paid expenses, `"Pay first"` for unpaid ones over $100, `"Unpaid"` for the rest. **Add a comment explaining why your checks are in that order**
- [x] Output: log `describeExpense` and `getPriority` for a few expenses, by index — `expenses[0]`, `expenses[1]`… 

 ### Stage 2 — after Session 5 (loops)

- [x] Replace the by-index lines with a **loop** that describes every expense
- [x] `getTotal(expenses)` — **returns** the total of all amounts
- [x] `getUnpaidTotal(expenses)` — **returns** the total still to pay
- [x] Use **destructuring** at least once 

### Stage 3 — after Session 6 (array methods), due before Session 7

- [x] `getUnpaid(expenses)` — **returns** a new array of only the unpaid expenses, using `filter`
- [x] `getLabels(expenses)` — **returns** an array of just the labels, using `map`
- [x] `findExpense(expenses, label)` — **returns** the expense with that label, using `find`
- [x] Your output handles `findExpense` finding **nothing** — search for something that isn't there, and show a sensible message instead of crashing
- [x] Rewrite at least one of your Stage 2 loops with an array method, if one fits. Keep a `for...of` for any sum — that's fine */

//Stage 1 Questions
//   1. What shape is an expense? Write one example.
// Expense is an object with multiple properties that are stored within an array.
//ex: expense = {label: "eggs", amount: 5, category: "food", isPaid: true} 

//   2. What do you want to find out about your expenses?
// The cost of each item/bill. If its been paid or not. The top priority of what needs to be paid.

// ---------- data ----------

//Stage 1
const expenses = [
  {label: "Electrical bill", amount: 90, category: "home", isPaid: true},
  {label: "Car insurance", amount: 120, category: "vehicle", isPaid: false},
  {label: "Rent", amount: 700, category: "home", isPaid: true},
  {label: "Phone", amount: 70, category: "personal", isPaid: false},
  {label: "Haircut", amount: 40, category: "personal", isPaid: false}
];

// ---------- functions ----------

//Stage 1
function describeExpense(expense) {
  return `${expense.label} - $${expense.amount} (${expense.category}, ${expense.isPaid})`;
};

function getPriority(expense) {
  if (expense.isPaid) {
    return "Paid";
  } else if (expense.amount > 100 && !expense.isPaid) {
    return "Pay first";
  } else {
    return "Unpaid";
  }
};

//Stage 2
function getTotal(expenses) {
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }
  return total;
};

// function getUnpaidTotal(expenses) {
//   let unpaidTotal = 0;
//   for (const expense of expenses) {
//     const {amount, isPaid} = expense;
//     if (!isPaid) {
//       unpaidTotal += amount;
//     }
//   }
//   return unpaidTotal;
// };

// Stage 3 - Rewritten with array method
function getUnpaidTotal(expenses) {
  const unpaid = expenses.filter((expense) => !expense.isPaid);
  let unpaidTotal = 0;
  for (const expense of unpaid) {
    unpaidTotal += expense.amount;
  } 
  return unpaidTotal;
};

//Stage 3
const getUnpaid = (expenses) => expenses.filter((expense) => !expense.isPaid);

const getLabels = (expenses) => expenses.map((expense) => expense.label);

function findExpense(expenses, label) {
  const expense = expenses.find((expense) => expense.label === label);
  if (expense) {
    return expense;
  } else {
    return "Cannot be found";
  }
};


// ---------- output ----------

// Stage 1
// console.log(describeExpense(expenses[0]));
// console.log(describeExpense(expenses[4]));
// console.log(getPriority(expenses[2]));
// console.log(getPriority(expenses[1]));

// Stage 2
// console.log(getUnpaidTotal(expenses));
// console.log(getTotal(expenses));

// Stage 3
// console.log(getUnpaid(expenses));
// console.log(getLabels(expenses));
// console.group(findExpense(expenses ,"Rent"));
// console.group(findExpense(expenses ,"Pizza"));
// console.log(getUnpaidTotal(expenses));