import React from 'react'
import { LuUtensils, LuTrendingUp, LuTrendingDown, LuTrash2,} from 'react-icons/lu'


const TransactionsInfoCard = ({
   title,
   icon,
   date,
   amount,
   type,
   hideDeleteBtn,
   onDelete
}) => {
   const getAmountStyles = () => {
  return type === "income"
    ? "bg-emerald-50 text-emerald-500" 
    : "bg-rose-50 text-rose-500";
};

return (
  <div className='group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-blue-50/40 transition-all duration-200'>

    {/* ICON */}
    <div className='w-12 h-12 flex items-center justify-center text-xl text-blue-600 bg-blue-100 rounded-full overflow-hidden'>
      {icon ? (
        <img src={icon} alt={title} className='w-6 h-6 object-contain' />
      ) : (
        <LuUtensils className='text-lg' />
      )}
    </div>

    {/* TITLE + DATE */}
    <div className='flex-1 flex items-center justify-between'>

      <div>
        <p className='text-sm font-medium text-gray-800'>{title}</p>
        <p className='text-xs text-gray-500'>{date}</p>
      </div>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-3'>

        {/* DELETE BUTTON */}
        {!hideDeleteBtn && (
          <button
            className='text-gray-400 hover:text-red-500 transition'
            onClick={onDelete}
          >
            <LuTrash2 size={18} />
          </button>
        )}

        {/* AMOUNT */}
        <div className={`flex items-center gap-1 px-2 py-1.5 rounded-md ${getAmountStyles()}`}>
          
          <h6 className='text-xs font-semibold'>
            {type === "income" ? "+" : "-"} ${amount}
          </h6>

          {type === "income" ? (
            <LuTrendingUp className='text-sm' />
          ) : (
            <LuTrendingDown className='text-sm' />
          )}

        </div>

      </div>
    </div>

  </div>
)
}
export default TransactionsInfoCard;
