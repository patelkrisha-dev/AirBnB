
import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Wallet,
  Plane,
  Hotel,
  Utensils,
  ShoppingBag,
  Trash2,
  Plus,
  IndianRupee
} from "lucide-react";

function Budget() {

  // Total trip budget
  const [totalBudget, setTotalBudget] = useState(() => {
    return Number(localStorage.getItem("totalBudget")) || 50000;
  });

  // Expense details
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses") || "[]");
  });

  // Form details
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  // Save budget and expenses
  useEffect(() => {
    localStorage.setItem("totalBudget", totalBudget);
  }, [totalBudget]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Calculate total expenses
  const totalExpenses = expenses.reduce((total, expense) => {
    return total + Number(expense.amount);
  }, 0);

  // Calculate remaining budget
  const remainingBudget = totalBudget - totalExpenses;

  // Add expense
  function addExpense(event) {

    event.preventDefault();

    if (!title || !amount || Number(amount) <= 0) {
      alert("Please enter valid expense details.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
      date: new Date().toLocaleDateString("en-IN")
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  // Delete expense
  function deleteExpense(id) {

    const updatedExpenses = expenses.filter((expense) => {
      return expense.id !== id;
    });

    setExpenses(updatedExpenses);
  }

  // Category icon
  function getCategoryIcon(category) {

    if (category === "Travel") {
      return <Plane size={20} />;
    }

    if (category === "Hotel") {
      return <Hotel size={20} />;
    }

    if (category === "Food") {
      return <Utensils size={20} />;
    }

    return <ShoppingBag size={20} />;
  }

  return (

    <div className="main-container">

      <Sidebar />

      <div className="budget-page">

        <Navbar />

        {/* Heading */}
        <div className="budget-heading">

          <h1>Budget Management 💰</h1>

          <p>Track your travel expenses and manage your budget.</p>

        </div>

        {/* Budget Cards */}
        <div className="budget-summary">

          <div className="budget-card">

            <div className="budget-card-icon">
              <Wallet size={23} />
            </div>

            <p>Total Budget</p>

            <h2>₹{totalBudget.toLocaleString("en-IN")}</h2>

          </div>

          <div className="budget-card">

            <div className="budget-card-icon expense-icon">
              <IndianRupee size={23} />
            </div>

            <p>Total Expenses</p>

            <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>

          </div>

          <div className="budget-card">

            <div className="budget-card-icon remaining-icon">
              <Wallet size={23} />
            </div>

            <p>Remaining Budget</p>

            <h2 className={remainingBudget < 0 ? "over-budget" : ""}>
              ₹{remainingBudget.toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

        {/* Budget Progress */}
        <div className="budget-progress">

          <div className="progress-heading">

            <h3>Budget Usage</h3>

            <span>
              {totalBudget > 0
                ? Math.round((totalExpenses / totalBudget) * 100)
                : 0}%
            </span>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${Math.min(
                  Math.max(totalBudget > 0 ? (totalExpenses / totalBudget) * 100 : 0, 0),
                  100
                )}%`
              }}
            ></div>

          </div>

          <p>
            {remainingBudget < 0
              ? "You have exceeded your budget!"
              : "Keep tracking your travel expenses."}
          </p>

        </div>

        {/* Set Budget */}
        <div className="budget-form-section">

          <h3>Set Your Trip Budget</h3>

          <div className="set-budget-form">

            <input
              type="number"
              min="1"
              placeholder="Enter total budget"
              value={totalBudget}
              onChange={(e) => setTotalBudget(Math.max(0, Number(e.target.value)))}
            />

          </div>

        </div>

        {/* Add Expense */}
        <div className="budget-form-section">

          <h3>Add New Expense</h3>

          <form className="expense-form" onSubmit={addExpense}>

            <input
              type="text"
              placeholder="Expense name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Hotel">Hotel</option>
              <option value="Shopping">Shopping</option>
            </select>

            <button type="submit">
              <Plus size={18} />
              Add Expense
            </button>

          </form>

        </div>

        {/* Expense History */}
        <div className="expense-history">

          <h3>Expense History</h3>

          {expenses.length > 0 ? (

            expenses.map((expense) => (

              <div className="expense-item" key={expense.id}>

                <div className="expense-left">

                  <div className="expense-icon-box">
                    {getCategoryIcon(expense.category)}
                  </div>

                  <div>
                    <h4>{expense.title}</h4>
                    <p>{expense.category} • {expense.date}</p>
                  </div>

                </div>

                <div className="expense-right">

                  <h4>
                    ₹{expense.amount.toLocaleString("en-IN")}
                  </h4>

                  <button
                    className="delete-expense"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>

            ))

          ) : (

            <p className="empty-expenses">
              No expenses added yet. Start tracking your trip expenses!
            </p>

          )}

        </div>

      </div>

    </div>
  );
}

export default Budget;
