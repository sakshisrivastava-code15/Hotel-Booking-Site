import React, { useState } from 'react'
import { assets, facilityIcons, roomsDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import StarIcon from '../components/StarIcon';

const CheckBox= ({label, selected= false, onChange=()=>{ }} )=>{
      return (
        <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
          <input type="checkbox" checked={selected} onChange={(e)=>onChange(e.target.checked, label)} />
          <span className='font-light select-none'>{label}</span>
        </label>
      )
}

const RadioButton= ({label, selected= false, onChange=()=>{ }} )=>{
      return (
        <label className='flex gap-3 items-center cursor-pointer mt-2 text-sm'>
          <input type="radio" name='sortOptions' checked={selected} onChange={(e)=>onChange(label)} />
          <span className='font-light select-none'>{label}</span>
        </label>
      )
}

const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);

  const roomTypes= [
    "Single Bed",
    "Double Bed",
    "Luxury Bed",
    "Family Suite",
  ];
  const priceRange= [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];
  const sortOptions= [
    "Price Low to High",
    "Price High to Low ",
    "Newest First",
  ];

  return (
    <div className='flex flex-col-reverse lg:flex-row items-start justify-between pt-25 md:pt-25 px-4 md:px-16 lg:px-24 xl:px-32'>
      <div>
        <div className='flex flex-col items-start text-left'>
          <h1 className='text-4xl md:text-[40px] capitalize'>hotel rooms</h1>
          <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174 capitalize '>take advantage of our limited-time offers and speacial packages to enhance yout stay and create unforgettable memories</p>
        </div>

        {roomsDummyData.map((room) => {
          return <div key={room._id}
            className='flex flex-col md:flex-row items-start py-7 gap-6 border-b border-gray-300 last:pb-30 last:border-0'>
            <img
              onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
              src={room.images[0]} alt="hotel image" title='View Room Details' className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer' />

            {/* HOTEL NAME TITLE AND CITY */}
            <div className='md:w-1/2 flex flex-col gap-2'>
              <p className='text-gray-500'>{room.hotel.city}</p>

              <p
                onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }}
                className='text-gray-500 text-3xl cursor-pointer'>{room.hotel.name}</p>
              {/* STAR RATING */}
              <div className='flex items-center'>
                <StarIcon />
                <p className='ml-2'>200+ reviews</p>
              </div>
              {/* ADDRESS AND LOCATION */}
              <div className='flex items-center gap-1 text-gray-500 mt-2 text-sm'>
                <img src={assets.locationIcon} alt="location" className='mb-2' />
                <span className='mb-2'>{room.hotel.address}</span>
              </div>
              {/* ROOM AMENITIES */}
              <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                {room.amenities.map((item, index) => {
                  return <div key={index}
                    className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70'>
                    <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                    <p className='text-xs'>{item}</p>
                  </div>
                })}
              </div>

              {/* ROOM PRICES */}
              <p className='text-xl font-medium text-gray-700'>${room.pricePerNight} /night</p>

            </div>
          </div>
        })}

      </div>

      {/* FITLERS */}
      <div className='bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 min-lg:mt-16'>

      <div className={`flex items-center justify-between px-5 py-2.5 mn-lg:border-b border-gray-300 ${openFilters && "border-b"}`}>

          <p className='text-base font-medium text-gray-800'>FITLERS</p>
          <div className='text-xs cursor-pointer'>
            <span className='lg:hidden' onClick={() => setOpenFilters(!openFilters)}>
              {openFilters ? "HIDE" : "SHOW"}
              </span>
            <span className='hidden lg:block'>CLEAR</span>
          </div>
        </div>
        {/* FITLER OPTIONS */}
        <div className={`${openFilters ? 'h-auto' : 'h-0 lg:h-auto'} overflow-hidden transition-all duration-700`}>
            <div className='px-5 pt-5'>
              <p className='font-medium text-gray-800 pb-2 capitalize'>popular filters</p>
              {roomTypes.map((room, index)=>{
                return <CheckBox key={index} label={room} />
              })}
            </div>

            <div className='px-5 pt-5'>
              <p className='font-medium text-gray-800 pb-2 capitalize'>price range</p>
              {priceRange.map((range, index)=>{
                return <CheckBox key={index} label={`$ ${range}`} />
              })}
            </div>

            <div className='px-5 pt-5 pb-5'>
              <p className='font-medium text-gray-800 pb-2 capitalize'>sort by</p>
              {sortOptions.map((option, index)=>{
                return <RadioButton key={index} label={option} />
              })}
            </div>

        </div>
      </div>

    </div>
  )
}

export default AllRooms
