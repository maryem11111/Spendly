import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import {useUserAuth} from "../../hooks/useUserAuth"
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import FiananceOverview from '../../components/Dashboard/FiananceOverview';
import ExpenseTransactions from '../../components/Dashboard/ExpenseTransactions'
import { LuHandCoins, LuWalletMinimal } from 'react-icons/lu';
import InfoCard from "../../components/Cards/InfoCard"
import RecentTransactions from "../../components/Dashboard/RecentTransactions"
import RecentIncomeWithChart from "../../components/Dashboard/RecentIncomeWithChart"
import RecentIncome from "../../components/Dashboard/RecentIncome"
import { IoMdCard } from "react-icons/io";
import Last30DaysExpense from '../../components/Dashboard/Last30DaysExpensee'
import {addThousandsSeparator} from "../../utils/helper"
const Homee = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () =>{
    if (loading) return;

    setLoading(true);

    try{
      const response = await axiosInstance.get(
        `${API_PATHS.DASHBOARD.GET_DATA}` );
        console.log("Dashboard Data:", response.data);
     

      if(response.data) {
        setDashboardData(response.data);
        console.log("Dashboard Data:", JSON.stringify(response.data, null, 2));
      }
    } catch (error) {
      console.log("Something went wrong. Please try again", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    return () => {
     
    }
  }, [])
  return (
    <DashboardLayout activeMenu = "Dashboard">
      <div className='my-5 mx-auto px-4 max-w-7xl'> 
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          <InfoCard
            icon= {<IoMdCard/>}
            label="Total Balance"
            value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
            color="bg-blue-100 text-blue-600"
          />
          <InfoCard
            icon= {<LuWalletMinimal/>}
            label="Total Income"
            value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
            color="bg-sky-100 text-sky-600"
          /> 
          <InfoCard
            icon= {<LuHandCoins/>}
            label="Total Expense"
            value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
            color="bg-indigo-100 text-indigo-600"
          />
        </div> 



        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
          <RecentTransactions 
             transactions= {dashboardData?.recentTransactions}
             onSeeMore={() => navigate("/expense")}
          />

          <FiananceOverview
            totalBalance={dashboardData?.totalBalance || 0}
            totalIncome={dashboardData?.totalIncome || 0}
            totalExpense={dashboardData?.totalExpense || 0}

          /> 
         <ExpenseTransactions 
           transactions={dashboardData?.last30DaysExpense?.transaction || []}
           onSeeMore={() => navigate("/expense")}
         />
          
          <Last30DaysExpense
            data={dashboardData?.last30DaysExpense?.transaction || []}
          />

          <RecentIncomeWithChart
            data={dashboardData?.last60DaysIncome.transaction?.slice(0,4) || []}
            totalIncome={dashboardData?.totalIncome || 0}
          />

          <RecentIncome 
             transactions={dashboardData?.last60DaysIncome?.transaction || []}
             onSeeMore={() => navigate("/income")}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Homee
