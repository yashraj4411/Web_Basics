document.addEventListener("DOMContentLoaded", () => {
  interface Transaction {
    id: string;
    title: string;
    amount: number;
    type: "income" | "expense";
    source: "monthly" | "savings";
    category?: string;
    date: string;
  }

  let transactions: Transaction[] = [];

  let totalMoney = 0;
  let monthlyBudget = 0;
  let savings = 0;

  /* ================= DOM ================= */

  const form = document.getElementById("transactionForm") as HTMLFormElement;
  const amountInput = document.getElementById("amount") as HTMLInputElement;
  const typeSelect = document.getElementById("type") as HTMLSelectElement;
  const sourceSelect = document.getElementById("source") as HTMLSelectElement;
  const dateInput = document.getElementById("date") as HTMLInputElement;
  const titleInput = document.getElementById("title") as HTMLInputElement;

  const totalMoneyEl = document.getElementById("totalMoney") as HTMLSpanElement;
  const monthlyBudgetEl = document.getElementById(
    "monthlyBudget",
  ) as HTMLSpanElement;
  const savingsEl = document.getElementById("savings") as HTMLSpanElement;

  const listEl = document.getElementById("transactionList") as HTMLUListElement;

  /* ================= FORM SUBMIT ================= */

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const amount = parseFloat(amountInput.value);
    const type = typeSelect.value as "income" | "expense";
    const source = sourceSelect.value as "monthly" | "savings";
    const date = dateInput.value;
    const title = titleInput.value.trim();
    const category = categorySelect.value;

    if (!title || isNaN(amount) || !type || !source || !date) {
      alert("Please fill all fields");
      return;
    }

    if (type === "expense" && !category) {
      alert("Please select category");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      title,
      amount,
      type,
      source,
      date,
      category: type === "expense" ? category : undefined,
    };

    transactions.push(newTransaction);

    if (type === "income") {
      totalMoney += amount;

      if (source === "monthly") {
        monthlyBudget += amount;
      } else {
        savings += amount;
      }
    } else {
      totalMoney -= amount;

      if (source === "monthly") {
        monthlyBudget -= amount;
      } else {
        savings -= amount;
      }
    }

    updateUI();
    form.reset();
  });

  /* ===============DropDown For Catagory=======*/
  const categoryContainer = document.getElementById(
    "categoryContainer",
  ) as HTMLDivElement;
  const categorySelect = document.getElementById(
    "category",
  ) as HTMLSelectElement;

  typeSelect.addEventListener("change", () => {
    // Show category only for expense
    if (typeSelect.value === "expense") {
      categoryContainer.style.display = "block";
    } else {
      categoryContainer.style.display = "none";
      categorySelect.value = "";
    }
  });

  /* ================= UPDATE UI ================= */

  function updateUI() {
    totalMoneyEl.textContent = totalMoney.toString();
    monthlyBudgetEl.textContent = monthlyBudget.toString();
    savingsEl.textContent = savings.toString();

    listEl.innerHTML = "";

    transactions.forEach((t) => {
      const li = document.createElement("li");

      li.classList.add(t.type === "income" ? "income" : "expense");

      li.innerHTML = `
           <span>
              <strong>${t.title}</strong> - ₹${t.amount} 
              (${t.type.charAt(0).toUpperCase() + t.type.slice(1)} | 
               ${t.source.charAt(0).toUpperCase() + t.source.slice(1)})
               ${t.category ? " | " + t.category : ""})
            </span>
            <button onclick="deleteTransaction('${t.id}')">Delete</button>
      `;

      listEl.appendChild(li);
    });
  }

  /* ================= DELETE ================= */

  function deleteTransaction(id: string) {
    const transaction = transactions.find((t) => t.id === id);
    if (!transaction) return;

    if (transaction.type === "income") {
      totalMoney -= transaction.amount;

      if (transaction.source === "monthly") {
        monthlyBudget -= transaction.amount;
      } else {
        savings -= transaction.amount;
      }
    } else {
      totalMoney += transaction.amount;

      if (transaction.source === "monthly") {
        monthlyBudget += transaction.amount;
      } else {
        savings += transaction.amount;
      }
    }

    transactions = transactions.filter((t) => t.id !== id);
    updateUI();
  }

  (window as any).deleteTransaction = deleteTransaction;
});
