import React from 'react'
import CustomPieChart from '../Charts/CustomPieChart';
const COLORS = [   "#6366F1", // Balance - Indigo
  "#F97316", // Expense - Orange
  "#EC4899",
  
];

const FiananceOverview = ({totalBalance, totalIncome, totalExpense}) => {

    const balanceData = [
        {name: "Total Balance" , amount: totalBalance},
        {name: "total Expense" , amount: totalExpense},
        {name: "total Income" , amount: totalIncome},
    ];
  return (
    <div className='card'>
        <div className='flex items-center justify-between'>
            <h5 className='text-lg'>Financial Overview</h5>
        </div>

            <CustomPieChart
            data = {balanceData}
            label = "Total Balance"
            totalAmount={`$${totalBalance}`}
            colors={COLORS}
            showTextAnchor
            />
    </div>
  );
};

export default FiananceOverview
