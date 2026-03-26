import React from 'react'
import { LuDownload } from 'react-icons/lu'
import TransactionsInfoCard from '../Cards/TransactionsInfoCard'
import moment from 'moment'

const IncomeList = ({transaction, onDelete, onDownload }) => {
  return (
   <div className=' card'>
     <div className='flex items-center justify-between'>
        <h5 className='text-lg'>Income Source </h5>

        <button className='card-btn' onClick={onDownload}>
            <LuDownload className='text-base'/> Download
        </button>
     </div>

     <div className=''>
        {transaction?.map((income) => (
            <TransactionsInfoCard
              key={income._id}
              title={income.source}
              icon={income.icon}
              date={moment(income.date).format("Do MMM YYYY")}
              amount={income.amount}
              type="income"
              onDelete={() => onDelete(income._id)}
            />
        ))}

     </div>


   </div>
    
  )
}

export default IncomeList