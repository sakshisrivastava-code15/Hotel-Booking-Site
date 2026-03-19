import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useClerk, useUser, UserButton } from '@clerk/react'

const bookIcon = () => {
    return <svg className="w-4 h-4 text-gray-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4" />
    </svg>
}

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const { openSignIn } = useClerk()
    const { user } = useUser()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {

        if(location.pathname !== '/'){
            setIsScrolled(true);
            return;
        }else{
            setIsScrolled(false)
        }
        setIsScrolled(prev=> location.pathname !== '/'? true : prev);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [location.pathname])

    return (

        <nav className={`flex items-center justify-between px-6 md:px-20 py-4 fixed top-0 left-0 w-full z-50 transition-all duration-300 
        ${isScrolled ? "bg-white shadow-md text-black": "text-white"}`}>

            {/* Logo */}
            <Link to='/'>
                <img src={assets.logo} alt="logo"   className={`h-8 ${isScrolled && "invert"}`} />
            </Link>

            {/* Desktop Links */}
            <div className="nav-links hidden md:flex items-center gap-6">

                <Link to='/' className="group flex flex-col">
                    Home
                    <span className={`h-[2px] w-0 transition-all duration-300 group-hover:w-full ${isScrolled ? "bg-black" : "bg-white"}`}></span>
                </Link>

                <Link to='/rooms' className="group flex flex-col">
                    Hotels
                    <span className={`h-[2px] w-0 transition-all duration-300 group-hover:w-full ${isScrolled ? "bg-black" : "bg-white"}`}></span>
                </Link>

                <Link to='/my-bookings' className="group flex flex-col">
                    Bookings
                    <span className={`h-[2px] w-0 transition-all duration-300 group-hover:w-full ${isScrolled ? "bg-black" : "bg-white"}`}></span>
                </Link>

                <Link to='/about' className="group flex flex-col">
                    About
                    <span className={`h-[2px] w-0 transition-all duration-300 group-hover:w-full ${isScrolled ? "bg-black" : "bg-white"}`}></span>
                </Link>

                <button className='border px-4 py-1 text-sm font-light rounded-full cursor-pointer hover:bg-white/10'
                    onClick={() => navigate('/owner')}>
                    Dashboard
                </button>

            </div>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-4 transition">
                <img src={assets.searchIcon} alt="" className={`${isScrolled && "invert"} hover:scale-[1.1] cursor-pointer`} />

                {user ? (
                    <UserButton>
                        <UserButton.MenuItems>
                            <UserButton.Action label='My Bookings' labelIcon={bookIcon} onClick={() => { navigate('/my-bookings') }} />
                        </UserButton.MenuItems>
                    </UserButton>
                ) : (
                    <button className='px-6 py-2 bg-black text-white rounded-full cursor-pointer hover:bg-black/70'
                        onClick={openSignIn}>
                        Login
                    </button>
                )}


            </div>

            {/* Mobile Menu Button */}

            <div className="flex gap-4 md:hidden cursor-pointer  ">
                <div>
                    {user && <UserButton>
                        <UserButton.MenuItems>
                            <UserButton.Action label='My Bookings' labelIcon={bookIcon} onClick={() => { navigate('/my-bookings') }} />
                        </UserButton.MenuItems>
                    </UserButton>}
                </div>


                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <img src={assets.menuIcon} alt="" />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed top-0 left-0 w-full h-screen bg-white text-black flex flex-col items-center justify-center gap-6 text-lg font-medium cursor-pointer transition-transform duration-500 md:hidden ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>

                <button
                    className="absolute top-6 right-6"
                    onClick={() => setIsMenuOpen(false)}
                >
                    ✕
                </button>

                <Link to='/ ' className='text-black' onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to='/rooms' className='text-black' onClick={() => setIsMenuOpen(false)}>Hotels</Link>
                <Link to='/my-bookings' className='text-black' onClick={() => setIsMenuOpen(false)}>Bookings</Link>
                <Link to='/about' className='text-black' onClick={() => setIsMenuOpen(false)}>About</Link>

                {user && <button className='border px-6 py-2 rounded-full text-black' onClick={() => navigate('/owner')}>
                    Dashboard
                </button>}

                {!user && <button className='bg-black text-white px-8 py-2 rounded-full'
                    onClick={openSignIn}>
                    Login
                </button>}

            </div>

        </nav>
    )
}

export default Navbar