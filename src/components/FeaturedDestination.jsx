import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCards from './HotelCards'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {

    const navigate = useNavigate()

    return (
        <div>
            <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
                <Title title='Featured Destination' subTitle='Discover our hand-picked hotels offering comfort, luxury, and unforgettable experiences. From cozy city rooms to relaxing resort escapes, find the perfect stay for your next trip.' />
                {roomsDummyData.slice(0, 4).map((room, index) => {
                    return <HotelCards key={room._id} room={room} index={index} />
                })}
            </div>

            <div className="flex justify-center">
                <button
                    className="my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer capitalize"
                    onClick={() => { navigate('/rooms'); window.scrollTo(0, 0) }}
                >
                    View all Destinations
                </button>
            </div>
        </div>
    )
}

export default FeaturedDestination
