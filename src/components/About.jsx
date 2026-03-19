import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <div className="pt-24 px-6 md:px-20">

            {/* Hero Section */}
            <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
                <img
                    src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
                    alt="hotel"
                    className="w-full md:w-1/2 rounded-xl shadow-md object-cover"
                />

                <div className="md:w-1/2">
                    <h1 className="text-3xl md:text-5xl font-semibold text-gray-800 mb-4">
                        About Our Hotel Booking Platform
                    </h1>
                    <p className="text-gray-600 leading-relaxed">
                        We simplify the way you discover and book hotels. Our platform is designed to provide a seamless experience—from browsing rooms to confirming your stay—all in just a few clicks. Whether you're planning a vacation or a business trip, we bring comfort and convenience together.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                    Our Mission
                </h2>
                <p className="text-gray-600 leading-relaxed">
                    Our mission is to make hotel booking effortless and transparent. We aim to connect travelers with the best stays while helping hotel owners manage their listings efficiently through a powerful and intuitive dashboard.
                </p>
            </div>

            {/* Features Section */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">

                <div className="p-6 rounded-xl shadow-sm border hover:shadow-md transition">
                    <img
                        src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg"
                        alt=""
                        className="rounded-lg mb-4 h-40 w-full object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
                    <p className="text-gray-600">
                        Browse rooms, check availability, and book instantly with a smooth and hassle-free experience.
                    </p>
                </div>

                <div className="p-6 rounded-xl shadow-sm border hover:shadow-md transition">
                    <img
                        src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"
                        alt=""
                        className="rounded-lg mb-4 h-40 w-full object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2">Manage Listings</h3>
                    <p className="text-gray-600">
                        Hotel owners can easily add, update, and manage room listings from a centralized dashboard.
                    </p>
                </div>

                <div className="p-6 rounded-xl shadow-sm border hover:shadow-md transition">
                    <img
                        src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg"
                        alt=""
                        className="rounded-lg mb-4 h-40 w-full object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2">Real-Time Updates</h3>
                    <p className="text-gray-600">
                        Stay updated with live booking status, availability, and insights to make better decisions.
                    </p>
                </div>

            </div>

            {/* Why Choose Us */}
            <div className="bg-[#f8fbff] rounded-xl p-8 md:p-12 text-center mb-20">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                    Why Choose Us
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    We combine modern technology with user-friendly design to deliver a reliable hotel booking experience. Our platform ensures secure bookings, easy navigation, and complete control for both travelers and hotel owners.
                </p>
            </div>

            {/* CTA Section */}
            <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                    Start Your Journey Today
                </h2>
                <p className="text-gray-600 mb-6">
                    Explore rooms, manage bookings, and experience a smarter way to travel.
                </p>

                <Link to='/rooms' ><button className="px-8 py-3 bg-black text-white rounded-full hover:bg-black/80 transition">
                    Explore Hotels
                </button></Link>
            </div>

        </div>
    )
}

export default About
