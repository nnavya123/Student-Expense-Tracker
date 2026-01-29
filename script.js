let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function addExpense() {
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value.toUpperCase();
    const month = document.getElementById("month").value;

    if (!amount || !category || !month) {
        alert("Fill all fields");
        return;
    }

    expenses.push({ amount, category, month });
    saveAndRender();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
    renderChart();
}

function renderExpenses() {
    const list = document.getElementById("expense-list");
    const selectedMonth = document.getElementById("month").value;
    list.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        if (selectedMonth && exp.month !== selectedMonth) return;

        total += exp.amount;
        list.innerHTML += `
            <tr>
                <td>${exp.amount}</td>
                <td>${exp.category}</td>
                <td>
                    <button onclick="deleteExpense(${index})">🗑️</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = total;
}

function renderChart() {
    const selectedMonth = document.getElementById("month").value;
    const categoryTotals = {};

    expenses.forEach(exp => {
        if (selectedMonth && exp.month !== selectedMonth) return;
        categoryTotals[exp.category] =
            (categoryTotals[exp.category] || 0) + exp.amount;
    });

    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("expenseChart"), {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data
            }]
        }
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

renderExpenses();
renderChart();
