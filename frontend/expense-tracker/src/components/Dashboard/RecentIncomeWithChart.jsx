import React, {useEffect,useState } from 'react'
import CustomPieChart from '../Charts/CustomPieChart'

const COLORS = ["#34D399", "#FBBF24", "#F87171", "#A78BFA", "#FCD34D", "#6EE7B7"];

const RecentIncomeWithChart = ({data, totalIncome}) => {
    const [chartData, setChartData] = useState([]);
// Prepare data pour la PieChart
  const  prepareChartData = () => {
    const dataArr = data?.map((item) =>({
        name: item?.source,
        amount: item?.amount,
    }));
    setChartData(dataArr);
  };
  useEffect(() => {
    prepareChartData();

    return () => {};
  }, [data]);
  return (
    <div className='card'>
        <div className='flex items-center justify-between'>
            <h5 className='text-lg'>Last 60 Days Income</h5>
        </div>

        <CustomPieChart
          data={chartData}
          label="total Income"
          totalAmount={`$${totalIncome}`}
          showTextAnchor
          colors={COLORS}
        />
    </div>
  )
}

export default RecentIncomeWithChart