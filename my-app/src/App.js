import React, { useState, useEffect } from 'react';

function App() {
  // LocalStorage-la irundhu data eduka primary state setup
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expenses_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense'); // income or expense
  const [category, setCategory] = useState('Food');

  // Data maarumpodhu automatic-ah save aagum
  useEffect(() => {
    localStorage.setItem('expenses_data', JSON.stringify(transactions));
  }, [transactions]);

  // Handle Form Submit
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!text.trim() || !amount) return alert('Please enter valid details!');

    const newTransaction = {
      id: Date.now(),
      text,
      amount: parseFloat(amount),
      type,
      category: type === 'income' ? 'Salary/Bonus' : category
    };

    setTransactions([newTransaction, ...transactions]);
    setText('');
    setAmount('');
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Calculations
  const incomeTotal = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expenseTotal = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalBalance = incomeTotal - expenseTotal;

  // Category Summary (Analytics)
  const categorySummary = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  return (
    <div className="container">
      <header>
        <h2>Daily Expense Dashboard</h2>
      </header>

      {/* Balance Cards */}
      <div className="balance-card">
        <h3>Total Balance</h3>
        <h1 style={{ color: totalBalance >= 0 ? '#2ecc71' : '#e74c3c' }}>
          ₹{totalBalance.toFixed(2)}
        </h1>
      </div>

      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">+₹{incomeTotal.toFixed(2)}</p>
        </div>
        <div>
          <h4>Expenses</h4>
          <p className="money minus">-₹{expenseTotal.toFixed(2)}</p>
        </div>
      </div>

      {/* Main Grid: Form & Analytics */}
      <div className="main-grid">
        {/* Form Component */}
        <div className="card">
          <h3>Add Transaction</h3>
          <form onSubmit={handleAddTransaction}>
            <div className="form-control">
              <label>Description</label>
              <input 
                type="text" 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="e.g., Grocery, Salary, Petrol" 
              />
            </div>
            
            <div className="form-control">
              <label>Amount (₹)</label>
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder="Enter amount..." 
              />
            </div>

            <div className="form-control">
              <label>Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            {type === 'expense' && (
              <div className="form-control">
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Bills">Bills</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            )}

            <button className="btn">Add Transaction</button>
          </form>
        </div>

        {/* Analytics Summary */}
        <div className="card">
          <h3>Category Analytics</h3>
          {Object.keys(categorySummary).length === 0 ? (
            <p>No expense data available</p>
          ) : (
            Object.keys(categorySummary).map(cat => (
              <div key={cat} className="analytics-row">
                <span>{cat}</span>
                <strong>₹{categorySummary[cat].toFixed(2)}</strong>
              </div>
            ))
          )}
        </div>
      </div>

      {/* History List */}
      <h3>Transaction History</h3>
      <ul className="list">
        {transactions.map(t => (
          <li key={t.id} className={t.type === 'income' ? 'plus' : 'minus'}>
            <span>{t.text} <small>({t.category})</small></span>
            <span>
              {t.type === 'income' ? '+' : '-'}₹{t.amount}
              <button onClick={() => deleteTransaction(t.id)} className="delete-btn">x</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;