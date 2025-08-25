import {useMemo} from "react";
import {ArrowDownLeft, ArrowUpLeft, Equal} from 'lucide-react'

export default function Trend({type, amount, prevAmount}) {

    const colorClasses = {
        'Income': "text-green-700 dark:text-green-300",
        'Expense': "text-red-700 dark:text-red-300",
        'Investment': "text-indigo-700 dark:text-indigo-300",
        'Saving': "text-yellow-700 dark:text-yellow-300",
    }
    const calcPercentageChange = (amount, prevAmount) => {
        if (!prevAmount || !amount) return 0;
        return ((amount - prevAmount) / prevAmount) * 100;
    }

    const percentageChange = useMemo(() => calcPercentageChange(amount, prevAmount).toFixed(0), [amount, prevAmount]);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);


    return <div className="ring rounded ring-green-500  w-3/4 p-8">
        <div className={`font-semibold ${colorClasses[type]}`}>{type}</div>
        <div className={`text-2xl font-semibold text-black dark:text-white mb-2`}>
            {amount ? formatCurrency(amount) : formatCurrency(0)}
        </div>
        <div className={`flex space-x-1 items-center`}>
            {percentageChange < 0 && <ArrowDownLeft className={`text-white rounded bg-red-500`}/>}
            {percentageChange == 0 && <Equal className="rounded ring ring-black"/>}
            {percentageChange > 0 && <ArrowUpLeft className={`text-white rounded bg-green-500`}/>}

            <div>{percentageChange}% vs las period</div>


        </div>
    </div>

}