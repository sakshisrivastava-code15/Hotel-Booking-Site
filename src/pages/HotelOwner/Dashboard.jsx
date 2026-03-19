import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState(dashboardDummyData);

  return (
    <div>
      <Title align='left' font='outfit' title='Dashboard' subTitle='Monitor your room listings, track bookings, manage availability, and stay updated with real-time insights—all from one centralized dashboard.' />

      <div className='flex gap-4 my-8'>

        {/* TOTAL BOOKINGS */}
        <div className='bg-primary/3 border border-primary/10 rounded flex p-4'>
          <img src={assets.totalBookingIcon} alt="Booking Icon" className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Booking</p>
            <p className='text-neutral-400 text-base'>{dashboardData.totalBookings}</p>
          </div>

        </div>

        {/* TOTAL REVENUE */}
        <div className='bg-primary/3 border border-primary/10 rounded flex p-4'>
          <img src={assets.totalRevenueIcon} alt="Revenue Icon" className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Revenue</p>
            <p className='text-neutral-400 text-base'>$ {dashboardData.totalRevenue}</p>
          </div>

        </div>

      </div>

      {/*RECENT BOOKINGS  */}
      <h2 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h2>
      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>

        <table className='w-full'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room Name</th>
              <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
              <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>

            </tr>
          </thead>

          <tbody className='text-sm'>
            {dashboardData.bookings.map((item,index)=>{
              return <tr key={index}>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>{item.user.username}</td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.room.roomType}</td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>$ {item.totalPrice}</td>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 flex'>
                  <button className={`py-1 px-3 text-xs rounded-full mx-auto ${item.isPaid ? 'bg-green-700 text-green-200' : 'bg-amber-500 text-yellow-800'}`}>
                    {item.isPaid ? 'Completed' : 'Pending'}</button>
                </td>

              </tr>
            })}
          </tbody>
        </table>

      </div>








    </div>

  )
}

export default Dashboard
