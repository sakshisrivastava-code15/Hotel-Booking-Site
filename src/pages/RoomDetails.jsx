import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets';
import StarIcon from '../components/StarIcon';

const RoomDetails = () => {
    const { id } = useParams();
    const [room, setRoom] = useState(null);
    const [mainImage, setMainImage] = useState(null);

    useEffect(() => {
        const room = roomsDummyData.find(room => room._id === id)
        room && setRoom(room)
        room && setMainImage(room.images[0])
    }, [])

    return room && (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>

            {/* ROOM DETAILS */}
            <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
                <h1 className='text-2xl md:text-3xl '>{room.hotel.name}
                    <span className='text-sm'>({room.roomType})</span>
                </h1>
                <p className='text-xs py-1.5 px-3 text-white font-semibold bg-orange-500 rounded-full'>20% OFF</p>
            </div>

            {/* ROOM RATING */}
            <div className='flex items-center gap-1 mt-2'>
                <StarIcon />
                <p className='ml-2'>200+ reviews</p>
            </div>

            {/* ROOM ADDRESS */}
            <div className='flex items-center gap-1 text-gray-500 mt-2'>
                <img src={assets.locationIcon} alt="location icon" />
                <span>{room.hotel.address}</span>
            </div>

            {/* ROOM IMAGES */}
            <div className='flex flex-col lg:flex-row mt-6 gap-6'>
                <div className='lg:w-1/2 w-full'>
                    <img src={mainImage} alt="Room Image" className='w-full rounded-xl shadow-lg object-cover' />
                </div>

                <div className='grid grid-cols-2 gap-4 lg:w-1/2 w-full'>
                    {room?.images.length > 1 && room.images.map((image, index) => {
                        return (
                            <img
                                onClick={() => setMainImage(image)}
                                key={index}
                                src={image}
                                alt="Room Image"
                                className={`w-full rounded-xl shadow-md object-cover cursor-pointer ${mainImage === image && 'outline-3 outline-orange-500'}`}
                            />
                        )
                    })}
                </div>
            </div>

            {/* ROOM HIGHLIGHTS */}
            <div className='flex flex-col md:flex-row md:justify-between mt-10'>
                <div className='flex flex-col'>
                    <h1 className='text-2xl md:text-3xl capitalize'>experience luxury like never before</h1>
                    <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>

                        {room.amenities.map((item, index) => {
                            return <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
                                <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                                <p className='text-xs'>{item}</p>
                            </div>
                        })}
                    </div>
                </div>

                {/* ROOM PRICE */}
                <p className='text-2xl font-medium'>${room.pricePerNight} /night</p>
            </div>

            {/* CHECK IN-OUT FORM */}
            <form className='flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-4 rounded-xl mx-auto mt-12 max-w-6xl'>

                <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>

                    <div className='flex flex-col'>
                        <label htmlFor='checkInDate' className='font-medium'>Check-In
                            <input type="date" id="checkInDate" placeholder='Check-In'
                            className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-range' required />
                        </label>
                    </div>

                        <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>

                    <div className='flex flex-col'>
                        <label htmlFor='checkOutDate' className='font-medium'>Check-Out
                            <input type="date" id="checkOutDate" placeholder='Check-Out'
                            className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-range' required />
                        </label>
                    </div>

                    <div className='w-px h-15 bg-gray-300/70 max-md:hidden'></div>

                    <div className='flex flex-col'>
                        <label htmlFor='guests' className='font-medium flex flex-col'>Guests
                            <input type="number" id="guests" placeholder='0' 
                            className='max-w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' required />
                        </label>
                    </div>


                </div>
                <button type='submit' className='bg-primary hover:bg-primary/70 active:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-20 py-3 md:py-3 text-base cursor-pointer' >
                Check Availability</button>
            </form>

            {/* COMMON SPECIFICATION */}
            <div className='mt-14 space-y-4'>
                {roomCommonData.map((spec, index)=>{
                    return <div key={index} className='flex items-start gap-2'>
                        <img src={spec.icon} alt={`${spec.title}-icon`} className='w-6.5' />
                        <div>
                            <p className='text-base'>{spec.title}</p>
                            <p className='text-gray-500'>{spec.description}</p>
                        </div>
                    </div>
                })}
            </div>

                {/* DESCIPTION */}
            <div className='max-w-2xl border-y border-gray-300 my-10 py-8 text-gray-500'>
                <p>
                    Guests will be allocated rooms based on floor availability to ensure the most comfortable and convenient stay experience. Each room is thoughtfully designed with modern amenities such as plush bedding, high-speed Wi-Fi, air conditioning, smart lighting, and a private bathroom with premium toiletries. Room prices vary depending on the type, occupancy, and seasonal rates, allowing guests to choose options that best suit their needs. Our booking system automatically adjusts room assignments to match the number of guests, providing optimal spacing and comfort for families, couples, or solo travelers. Additional services such as daily housekeeping, room service, and 24/7 support are available to enhance your stay, ensuring that every guest enjoys a seamless, relaxing, and memorable experience from check-in to check-out.
                </p>
            </div>

            {/* POSTED BY */}
            <div className='flex flex-col items-start gap-4'>
                <div className='flex gap-4'>
                    <img src={room.hotel.owner.image} alt="Host"  className='h-12 w-12 md:h-16 md:w-16 rounded-full'/>
                    <div>
                        <p className='text-lg md:text-xl'>Hosted by {room.hotel.name}</p>
                        <div className='flex items-center mt-1'>
                            <StarIcon />
                            <p className='ml-2'>200+ reviews</p>
                        </div>
                    </div>
                </div>
                <button className='px-4 py-2 mt-4 rounded text-white bg-primary hover:bg-primary/70 transition-all cursor-pointer'> Contact Now</button>
            </div>

        </div>
    )
}

export default RoomDetails