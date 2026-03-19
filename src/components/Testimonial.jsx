import React from 'react'
import Title from './Title'
import StarIcon from './StarIcon' 
import { testimonials } from '../assets/assets'

const Testimonial = () => {
    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30'>
            
            <Title 
                title='What Our Guests Say' 
                subTitle='Experience hospitality through the words of our valued guests. Where comfort meets satisfaction—our guests say it best.' 
            />

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20 pb-4">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="w-full border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white"
                    >
                        <div className="flex flex-col items-center justify-center p-6 text-center">

                            <div className="flex mb-3">
                                <StarIcon rating={testimonial.rating} />
                            </div>

                            <p className="my-4 text-sm text-gray-600">
                                "{testimonial.review}"
                            </p>

                            <div className="flex items-center justify-center mt-4">
                                <img
                                    className="rounded-full w-10 h-10"
                                    src={testimonial.image}
                                    alt={`${testimonial.name} profile`}
                                />
                                <div className="ml-3 text-left">
                                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.address}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Testimonial