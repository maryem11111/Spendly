import React from 'react';
import { LuArrowRight } from "react-icons/lu";
import moment from 'moment';
import TransactionsInfoCard from '../Cards/TransactionsInfoCard';

const ExpenseTransactions = ({ transactions, onSeeMore }) => {


  return (
    <div className='card border p-4 bg-white shadow-md rounded-lg'>
      <div className='flex items-center justify-between'>
        <h5 className='text-lg font-semibold'>Expenses</h5>
        <button className='card-btn flex items-center gap-1 text-blue-600 hover:text-blue-800' onClick={onSeeMore}>
          See All <LuArrowRight className='text-base' />
        </button>
      </div>

      <div className='mt-4 space-y-3'>
        {transactions?.slice(0,5)?.map((expense) => (
            <TransactionsInfoCard
                key={expense._id}
                title={expense.category}
                icon={expense.icon}
                date={moment(expense.date).format("Do MMM YYYY")}
                amount={expense.amount}
                type="expense"
                hideDeleteBtn
            />

        ))}
      </div>
    </div>
  );
};

export default ExpenseTransactions;