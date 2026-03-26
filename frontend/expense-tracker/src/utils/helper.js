import moment from "moment";

export const validateEmail = (email) =>{
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const getInitials = (name) =>{
    if (!name) return "";

    const words = name.split(" ");
    let initials = "";

    for (let i = 0; i< Math.min(words.length, 2 ); i++){
        initials += words [i][0];
    }

return initials.toUpperCase();
};


export const addThousandsSeparator = (num) => {
    if (num == null || isNaN(num)) return "";

    const [integerPart, fractionalPart] = num.toString().split(".");
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

    return fractionalPart 
      ? `${formattedInteger}.${fractionalPart}`
      : formattedInteger;
    
};

export const prepareExpenseBarChartData = (data = []) => {
  if (!data || data.length === 0) return [];

  return data.map((item, index) => ({
    month:item?.date 
      ? new Date(item.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) 
      : `Day ${index + 1}`,// clé pour XAxis
    amount: item?.amount || 0,              // clé pour Bar
    category: item?.category || "Others",   // pour le tooltip
  }));
    
};


export const prepareIncomeBarChartData = (data = []) => {
  if (!data || data.length === 0) return [];
  const validData = data.filter(item => item.date);

  const sortedData = [...validData].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = sortedData.map((item) => {
    const dateObj = new Date(item.date);
    
    return {
      
      month: dateObj.toLocaleDateString("fr-FR", { 
        month: "short", 
        day: "numeric" 
      }),
      amount: item.amount || 0,
      source: item.source || "Source inconnue"
    };
  });

  return chartData;
};


export const prepareExpenseLineChartData = (data = []) => {
  const sortedData = [...data].sort((a,b) => new Date(a.date) - new Date(b.date)) ;


  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format('Do MMM'),
    amount: item?.amount,
    category: item?.category,
  }));

  return chartData;
};





