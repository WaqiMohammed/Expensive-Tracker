// import React from 'react'
import { useEffect, useState } from 'react';
import StatCard from './Components/StatCard'; 
import type {Transaction} from './Types/transaction';

const App = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const storedTransactions = localStorage.getItem('transactions');
    return storedTransactions ? JSON.parse(storedTransactions): []; 
  }
);



const income = transactions.reduce((total, transaction) => {
  return transaction.type === "income" ? total + transaction.amount : total;
}, 0);

const expenses = transactions.reduce((total, transaction) => {
  return transaction.type === "expense" ? total + transaction.amount : total;
}, 0);

const balance = income - expenses;

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {style: "currency", currency: "INR", maximumFractionDigits: 0}).format(amount);
}

const [title, setTitle] = useState('');
const [amount, setAmount] = useState('');
const [category, setCategory] = useState("Food");
const [type, setType] = useState <"income" | "expense"> ("expense");
const [editingId, setEditingId] = useState <number | null> (null);


// to edit section
function handleEdit(transaction: Transaction) {
  setTitle(transaction.title);
  setAmount(transaction.amount.toString());
  setCategory(transaction.category);
  setType(transaction.type);
  setEditingId(transaction.id);
}

// to delete section
function handleDelete(id: number) {
  setTransactions((prevTransactions) => prevTransactions.filter((transaction) => transaction.id !== id));
}

//LOCAL STORAGE
useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}, [transactions])


function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  
  if(!title.trim() || !amount.trim() || Number(amount) <= 0) {
    return;
  }
  const newTransaction: Transaction = {
    id: editingId ?? Date.now(),
    title: title,
    amount: Number(amount),
    category: category,
    type: type,
  };

  if (editingId !== null) {
    setTransactions((prevTransactions) => prevTransactions.map((transactions) => transactions.id === editingId ? newTransaction : transactions));
  } else {
    setTransactions((prevTransactions) => [
    ...prevTransactions,
    newTransaction,
  ]);
  }

  setTitle('');
  setAmount('');
  setCategory('Food');
  setType('expense');
  setEditingId(null);
}
  return (
    <div className= "min-h-screen bg-slate-950 p-8">
      <h1 className="text-4xl font-bold text-white">
        My Dashboard
      </h1>
      <p className='text-slate-400 mt-2 mb-8'>
        Track your Income and Expenses.. 
      </p>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

        <StatCard 
        title="Total Balance"
        amount={formatCurrency(balance)}
        description="Available"
        />
        <StatCard 
        title="Total Income"
        amount={formatCurrency(income)}
        description="Earnings"
        />
        <StatCard 
        title="Total Expenses"
        amount={formatCurrency(expenses)}
        description="Spending"
        />

// form input
      </div>
        <form onSubmit={handleSubmit} className='bg-slate-900 border border-slate-800 p-6 rounded-2xl mt-6 mb-3'>

        <h2 className='text-xl font-bold text-white mb-4'>
          Add New Transaction
        </h2>

        <input type="text" 
        placeholder="Title"
        value={title} 
        onChange={(e) => setTitle(e.target.value)}
        className='w-full p-3 outline-none mb-3 rounded-lg bg-slate-800 text-white'/>

        <input type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)} 
        className='w-full p-3 outline-none mb-3 rounded-lg bg-slate-800 text-white' />

      <select value={category} onChange={(e) => setCategory(e.target.value)} className='w-full outline-none p-3 mb-3 rounded-lg bg-slate-800 text-white'>
        <option value="food">Food</option>
        <option value="shopping">Shopping</option>
        <option value="salary">Salary</option>
        <option value="bills">Bills</option>
        <option value="other">Other</option>
      </select>

      <select value={type} onChange={(e) => setType(e.target.value as "income" | "expense")} className='w-full outline-none p-3 mb-3 rounded-lg bg-slate-800 text-white'>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button
      type='submit'
      className='bg-blue-600 hover:bg-blue-800 text-white px-5 py-3 rounded-lg'>
        {editingId !==null ? "update Transaction" : "Add Transaction"}
      </button>

      </form>
      <div className='mt-10'>
        <h2 className='text-2xl font-bold text-white mb-4'>
          Recent Transactions
        </h2>
      </div>
      <div className='space-y-3'>
        {transactions.map((transaction) => (
        <div 
          key={transaction.id} 
          className=' flex items-center justify-between bg-slate-800 p-4 rounded-lg mb-3'>
            
            <div>
              <h3 className='font-semibold text-white'>{transaction.title}</h3>
              <p className='text-slate-400'>
                {transaction.category}
              </p>
            </div>
          
          <div className='flex items-center gap-4'>
            <p className={`text-xl font-bold ${transaction.type === "income" ? "text-green-500" : "text-red-500"}`}>
            {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
          </p>
          </div>
          
          <div className='mt-2 gap-3 flex'>
            <button onClick={() => handleEdit(transaction)} 
            className='text-white bg-blue-500 hover:bg-blue-700  px-4 py-3 rounded-xl'>
              Edit
            </button>
            <button onClick={() => handleDelete(transaction.id)} 
            className='text-white bg-red-500 hover:bg-red-700  px-4 py-3 rounded-xl'>
              Delete
            </button>

          </div>
        </div>
      ))}
      </div>
    </div>
  );
} 

export default App