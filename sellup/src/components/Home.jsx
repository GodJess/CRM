import './Home.css'

import girl from '../assets/girl.png'
import phone from '../assets/moneyphone.png'
import money from '../assets/money.png'
import Calendar from 'react-calendar'
import Header from './Header/Header'
import { BarChart, Bar, Cell, ReferenceLine, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useState } from 'react'

const Home = () =>{


      const salesData = [
        { month: 'Jan', currentYear: 4200, previousYear: 3800 },
        { month: 'Feb', currentYear: 3000, previousYear: 2900 },
        { month: 'Mar', currentYear: 6000, previousYear: 5200 },
        { month: 'Apr', currentYear: 4800, previousYear: 4100 },
        { month: 'May', currentYear: 5200, previousYear: 4500 },
        { month: 'Jun', currentYear: 5800, previousYear: 5000 },
        { month: 'Jul', currentYear: 6200, previousYear: 5500 },
        { month: 'Aug', currentYear: 6500, previousYear: 5800 },
        { month: 'Sep', currentYear: 7000, previousYear: 6200 },
        { month: 'Oct', currentYear: 7500, previousYear: 6800 },
        { month: 'Nov', currentYear: 8000, previousYear: 7200 },
        { month: 'Dec', currentYear: 8500, previousYear: 7800 }
    ];

  const data = [
    { name: 'Mon', sales: 4200, fill: '#0BF4C8' },
    { name: 'Tue', sales: 3800, fill: '#FAD85D' },
    { name: 'Wed', sales: 5200, fill: '#F2A0FF' },
    { name: 'Thu', sales: 4800, fill: '#FF6B6B' },
    { name: 'Fri', sales: 6500, fill: '#6B66FF' },
    { name: 'Sat', sales: 7200, fill: '#FF8E4A' },
    { name: 'Sun', sales: 5800, fill: '#4AC6FF' }
  ];
  
    const [activeIndex, setActiveIndex] = useState(null);


    return(
            <div className="OtherStyle">
                <div className="components-info">
                    <div className="components-info-main-block">
                        <div className="info-greeting-block">
                            <h1>Hello, Yakov</h1>
                        </div>
                        <div className="info-subtruk-block">
                            <div className="info-subtruk">
                               <div className="subtruk-content">
                                    <div className="content-container">
                                        <div className="content-name">
                                            Weekly Balance
                                        </div>

                                        <div className="content-count">
                                            $ 20K
                                        </div>

                                        <div className="content-descript">
                                            View entire list
                                        </div>
                                    </div>
                                    <div className="subtruk-img" style={{backgroundImage: `url(${money})`}}>
                                    </div>
                                </div>

                                <div className="block-bookmark">
                                    <div className="book-mark">
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                    </div>

                                </div>
                            </div>
                            <div className="info-subtruk">

                               <div className="subtruk-content">
                                    <div className="content-container">
                                        <div className="content-name">
                                            Orders In Line
                                        </div>

                                        <div className="content-count">
                                            750
                                        </div>

                                        <div className="content-descript">
                                            View entire list
                                        </div>
                                    </div>
                                    <div className="subtruk-img" style={{backgroundImage: `url(${phone})`}}>
                                    </div>
                                </div>

                                <div className="block-bookmark2">
                                    <div className="book-mark">
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                    </div>

                                </div>

                                <div className="block-bookmark">
                                    <div className="book-mark">
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                        <div className="mark"></div>
                                    </div>

                                </div>
                            </div>
                            <div className="info-subtruk">
                                <div className="subtruk-content">
                                    <div className="content-container">
                                        <div className="content-name">
                                            New Clients
                                        </div>

                                        <div className="content-count">
                                            150
                                        </div>

                                        <div className="content-descript">
                                            View entire list
                                        </div>
                                    </div>
                                    <div className="subtruk-img" style={{backgroundImage: `url(${girl})`}}>
                                    </div>
                                </div>


                                <div className="block-bookmark2">
                                    <div className="book-mark">
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                        <div className="mark2"></div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div className="info-weekly-container">

                            <div className="container-analitics">
                                <div className="main-block-analitics">
                                    <div className="analitic-container-header">Sales</div>
                                    <div className="analitic-content">
                                         <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={250}>
                                        <LineChart
                                            data={salesData}
                                            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#545454" />
                                            <XAxis 
                                                dataKey="month" 
                                                stroke="#fff" 
                                                tick={{ fill: '#fff' }}
                                            />
                                            <YAxis 
                                                stroke="#fff" 
                                                tick={{ fill: '#fff' }}
                                                label={{ 
                                                    value: '', 
                                                    angle: -90, 
                                                    position: 'insideLeft',
                                                    fill: '#fff'
                                                }}
                                            />
                                            <Tooltip 
                                                contentStyle={{
                                                    backgroundColor: '#2a2a2a',
                                                    borderColor: '#0BF4C8',
                                                    borderRadius: '10px'
                                                }}
                                            />
                                            <Legend 
                                                wrapperStyle={{
                                                    paddingTop: '20px'
                                                }}
                                            />
                                            <Line 
                                                type="monotone" 
                                                dataKey="currentYear" 
                                                name={`${new Date().getFullYear()} (Current)`}
                                                stroke="#0BF4C8" 
                                                strokeWidth={3}
                                                dot={{ r: 1 }}
                                                activeDot={{ r: 2 }}
                                            />
                                            <Line 
                                                type="monotone" 
                                                dataKey="previousYear" 
                                                name={`${new Date().getFullYear() - 1} (Previous)`}
                                                stroke="#FAD85D" 
                                                strokeWidth={3}
                                                dot={{ r: 1}}
                                                activeDot={{ r: 2}}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                    </div>
                                </div>
                            </div>

                            <div className="container-calendar">
                                <div className="main-block-analitics">
                                    <div className="analitic-container-header">Calendar</div>
                                    <div className="analitic-content">
                                        <Calendar className="styled-calendar" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="info-income-container">

                             <div className="container-weekly">
                                <div className="main-block-analitics">
                                    <div className="analitic-container-header">Weekly Sales</div>
                                    <div className="weekly-content">
                                        <div className="chart-container">
                                           <ResponsiveContainer width="100%" height={200}>
                                                <BarChart
                                                    data={[
                                                    { name: 'Mon', sales: 4200, fill: '#0BF4C8' },
                                                    { name: 'Tue', sales: 3800, fill: '#FAD85D' },
                                                    { name: 'Wed', sales: 5200, fill: '#F2A0FF' },
                                                    { name: 'Thu', sales: 4800, fill: '#FF6B6B' },
                                                    { name: 'Fri', sales: 6500, fill: '#6B66FF' },
                                                    { name: 'Sat', sales: 7200, fill: '#FF8E4A' },
                                                    { name: 'Sun', sales: 5800, fill: '#4AC6FF' }
                                                    ]}
                                                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                                                >
                                                    <defs>
                                                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#0BF4C8" stopOpacity={0.8}/>
                                                        <stop offset="100%" stopColor="#0BF4C8" stopOpacity={0.2}/>
                                                    </linearGradient>
                                                    </defs>
                                                    <CartesianGrid 
                                                    strokeDasharray="3 3" 
                                                    stroke="#3A3A3A" 
                                                    vertical={false}
                                                    />
                                                    <XAxis 
                                                    dataKey="name" 
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#A0A0A0', fontSize: 12 }}
                                                    />
                                                    <YAxis 
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#A0A0A0', fontSize: 12 }}
                                                    tickFormatter={(value) => `$${value / 1000}k`}
                                                    />
                                                    <Tooltip 
                                                    contentStyle={{
                                                        background: '#2A2A2A',
                                                        border: '1px solid #3A3A3A',
                                                        borderRadius: '8px',
                                                        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
                                                    }}
                                                    formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']}
                                                    labelFormatter={(label) => `Day: ${label}`}
                                                    cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                                                    />
                                                    <Bar 
                                                        dataKey="sales" 
                                                        radius={[4, 4, 0, 0]}
                                                        animationDuration={1500}
                                                        onMouseEnter={(data, index) => setActiveIndex(index)}
                                                        onMouseLeave={() => setActiveIndex(null)}
                                                        >
                                                    {data.map((entry, index) => (
                                                        <Cell 
                                                        key={`cell-${index}`} 
                                                        fill={entry.fill}
                                                        stroke={entry.fill}
                                                        strokeWidth={index === activeIndex ? 2 : 0}
                                                        />
                                                    ))}
                                                    </Bar>
                                                    <ReferenceLine 
                                                    y={0} 
                                                    stroke="#3A3A3A" 
                                                    />
                                                </BarChart>
                                            </ResponsiveContainer>
                                            </div>
                                    </div>
                                </div>
                            </div>

                            <div className="container-table-customer">
                                <div className="main-block-analitics">
                                    <div className="analitic-container-header">Customer Details</div>
                                    <div className="analitic-content">
                                        <table className='tableSales'>
                                                <tr>
                                                    <th>id</th>
                                                    <th className='cellNotImportan'>Customer</th>
                                                    <th>Date</th>
                                                    <th className='cellNotImportan'>Invoiced Amount</th>
                                                    <th>Status</th>
                                                </tr>

                                                <tr>
                                                    <td>RZ17308</td>
                                                    <td className='cellNotImportan'>Pranjalpets</td>
                                                    <td>13/01/2022</td>
                                                    <td className='cellNotImportan'>$ 54 000</td>
                                                    <td className='Status Three'>Shipped</td>
                                                </tr>
                                                <tr>
                                                    <td>RZ8308</td>
                                                    <td className='cellNotImportan'>Adom.com</td>
                                                    <td>13/01/2022</td>
                                                    <td className='cellNotImportan'>$ 30 000</td>
                                                    <td className='Status Two'>Delivered</td>
                                                </tr>
                                                <tr>
                                                    <td>RZ8765</td>
                                                    <td className='cellNotImportan'>Pranjalpets</td>
                                                    <td>13/01/2022</td>
                                                    <td className='cellNotImportan'>$ 4 000</td>
                                                    <td className='Status One'>Shipped</td>
                                                </tr>
                                        </table>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
                <div className="component-statistic">
                    <div className="container-statistic"></div>
                </div>
            </div>

    )
}
 export default Home