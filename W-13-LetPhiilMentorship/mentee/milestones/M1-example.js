// Task Tracker — console version
//
// This is the PARALLEL to your Expense Tracker. Same structure, different data.
// Read it, run it, then build yours with the same shape.
// Don't copy it line by line: every function name, property and message in yours
// should be about expenses, not tasks.
//
// Design check
// Shape: a list of tasks. Each has a title, whether it's done, and a priority (1 = most urgent).
// Example: { title: "Buy milk", isDone: false, priority: 1 }

/* ### Stage 1 — start now, after Session 4

- [ ] **Design check** at the top of your file, as a comment: what shape is an expense, in plain English — and one example expense
- [ ] An array of **at least 5 expenses**. Each needs at least:
  - a label (text)
  - an amount (a **number** — not `"45"`)
  - a category (text)
  - whether it's paid (a boolean)
- [ ] Mix it up: some paid, some unpaid, at least 2 categories, at least one over $100
- [ ] `describeExpense(expense)` — **returns** a sentence about one expense, like `Internet — $45 (home, unpaid)`
- [ ] `getPriority(expense)` — **returns** a label using `if` / `else if`: `"Paid"` for paid expenses, `"Pay first"` for unpaid ones over $100, `"Unpaid"` for the rest. **Add a comment explaining why your checks are in that order**
- [ ] Output: log `describeExpense` and `getPriority` for a few expenses, by index — `expenses[0]`, `expenses[1]`… 

 ### Stage 2 — after Session 5 (loops)

- [ ] Replace the by-index lines with a **loop** that describes every expense
- [ ] `getTotal(expenses)` — **returns** the total of all amounts
- [ ] `getUnpaidTotal(expenses)` — **returns** the total still to pay
- [ ] Use **destructuring** at least once */

// ---------- data ----------

const tasks = [
  { title: "Buy milk", isDone: false, priority: 1 },
  { title: "Call bank", isDone: true, priority: 2 },
  { title: "Pay rent", isDone: false, priority: 3 }
];

// ---------- functions ----------
// Each one takes ONE task and RETURNS something. None of them logs.

function getStatus(task) {
  // Done first: a finished task shouldn't show as urgent.
  if (task.isDone) return "Done";
  if (task.priority === 1) return "Urgent";
  return "To do";
}

function describeTask(task) {
  return `${task.title}: ${getStatus(task)}`;
}

// ---------- output ----------
// The only console.logs are here, at the edge.

console.log(describeTask(tasks[0]));
console.log(describeTask(tasks[1]));
console.log(describeTask(tasks[2]));
