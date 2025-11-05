// select Dom element
const form = document.getElementById('ExpenseForm');

const expenseName = document.getElementById('ExpenseName');
const expenseAmount = document.getElementById('ExpenseAmount');
const expenseDate = document.getElementById('ExpenseDate');
const expenseList = document.getElementById('ExpenseList');

// get data from local storage

let expense = JSON.parse(localStorage.getItem('expense')) || [];

// function to display expense data

const renderExpenses = () => {
  expenseList.innerHTML = '';
  expense.forEach((item, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
    <td>${item.name}</td>
      <td>${item.about}</td>
      <td>${item.date}</td>
        <td><span class ='delete-btn' data-index ="${index}">X</span></td>
    `;
    expenseList.appendChild(row);
  });
};

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const newExpense = {
    name: expenseName.value,
    about: expenseAmount.value,
    date: expenseDate.value,
  }
  expense.push(newExpense);

  localStorage.setItem('expense', JSON.stringify(expense));

  // render the expense form
  renderExpenses();

  // clear the form after submission
  form.reset();
});

renderExpenses();

expenseList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = e.target.dataset.index;
    console.log('check Index : ' ,index);
    expense.splice(index, 1);

    localStorage.setItem('expense', JSON.stringify(expense)); //update the local storage
    console.log('Updated expense array: ', expense);
    // render function call again after updation
    renderExpenses();
  }
});

// to call the render function initially
renderExpenses();
