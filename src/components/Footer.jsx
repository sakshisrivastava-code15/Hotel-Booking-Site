import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <footer class="flex flex-col items-center justify-around w-full py-10 text-sm bg-[#e9f4ff] text-gray-800/70">
            <img src={assets.logo} alt="" className=' invert' />

            <div className="flex items-center gap-4 mt-3 text-indigo-500">
                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.facebookIcon} alt="" className='w-6' />
                </a>
                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.instagramIcon} alt="" className='w-6' />
                </a>
                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.twitterIcon} alt="" className='w-6' />
                </a>
                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.linkendinIcon} alt="" className='w-6' />
                </a>
            </div>

            <div className="w-full border-t border-gray-300 my-3"></div>
            <p class="mt-2 text-center ">Copyright © 2025 <a href="https://prebuiltui.com">PrebuiltUI</a>. All rights reservered.</p>
            <div class="flex items-center gap-4 mt-6">
                <a href="#" class="font-medium text-gray-800 hover:text-black transition-all">
                    Brand Guidelines
                </a>
                <div class="h-4 w-px bg-black/20"></div>
                <a href="#" class="font-medium text-gray-800 hover:text-black transition-all">
                    Trademark Policy
                </a>
            </div>
        </footer>
    )
}

export default Footer