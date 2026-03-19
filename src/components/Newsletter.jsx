import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'

const Newsletter = () => {
    return (
        <div class=" bg-slate-900 mx-20 my-15 px-5 text-center text-white py-12 flex flex-col items-center justify-center">
            <Title title='Stay Inspired' subTitle={
                <>
                    Subscribe to receive handpicked experiences, luxury offers, and personalized travel inspiration.
                    <br />
                    Get exclusive deals, updates, and travel inspiration—straight to your inbox.
                </>
            } />
            <p class="text-indigo-500 font-medium mt-2">Get updated</p>

            <div class="flex items-center justify-center mt-10 border border-slate-600 focus-within:outline focus-within:outline-indigo-600 text-sm rounded-full h-14 max-w-md w-full">

                <input type="text" class="bg-transparent outline-none rounded-full px-4 h-full flex-1" placeholder="Enter your email address" />

                <button class="bg-indigo-600 text-white rounded-full h-11 mr-1 px-8 flex items-center justify-center gap-2 cursor-pointer">
                    Subscribe now
                    <img src={assets.arrowIcon} alt="arrow-icon" className='w-3.5 invert group-hover:translate-x-1 transition-all ' />

                </button>
            </div>
        </div>

    )
}

export default Newsletter
