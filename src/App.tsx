// import React from 'react'
import StatCard from './Components/StatCard';

const App = () => {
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
        amount="₹25,000"
        description="Available"
        />
        <StatCard 
        title="Total Income"
        amount="₹30,000"
        description="Earnings"
        />
        <StatCard 
        title="Total Expenses"
        amount="₹5,000"
        description="Spending"
        />

      </div>

    </div>
  )
}

export default App