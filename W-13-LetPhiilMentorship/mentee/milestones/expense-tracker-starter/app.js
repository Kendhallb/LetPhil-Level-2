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


// M1 - Stage 1 Questions
//   1. What shape is an expense? Write one example.
// Expense is an object with multiple properties that are stored within an array.
//ex: expense = {label: "eggs", amount: 5, category: "food", isPaid: true} 

//   2. What do you want to find out about your expenses?
// The cost of each item/bill. If its been paid or not. The top priority of what needs to be paid.


// ---------- data ----------

// M1 - Stage 1
const expenses = [
  {label: "Electrical bill", amount: 90, category: "home", isPaid: true},
  {label: "Car insurance", amount: 120, category: "vehicle", isPaid: false},
  {label: "Rent", amount: 700, category: "home", isPaid: true},
  {label: "Phone", amount: 70, category: "personal", isPaid: false},
  {label: "Haircut", amount: 40, category: "personal", isPaid: false}
];

// ---------- functions ----------

// M1 - Stage 1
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

// M1 - Stage 2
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

// M1 - Stage 3 - Rewritten with array method
function getUnpaidTotal(expenses) {
  const unpaid = expenses.filter((expense) => !expense.isPaid);
  let unpaidTotal = 0;
  for (const expense of unpaid) {
    unpaidTotal += expense.amount;
  } 
  return unpaidTotal;
};

// M1 - Stage 3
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

// M1 - Stage 1
// console.log(describeExpense(expenses[0]));
// console.log(describeExpense(expenses[4]));
// console.log(getPriority(expenses[2]));
// console.log(getPriority(expenses[1]));

// M1 - Stage 2
// console.log(getUnpaidTotal(expenses));
// console.log(getTotal(expenses));

// M1 - Stage 3
// console.log(getUnpaid(expenses));
// console.log(getLabels(expenses));
// console.group(findExpense(expenses ,"Rent"));
// console.group(findExpense(expenses ,"Pizza"));
// console.log(getUnpaidTotal(expenses));