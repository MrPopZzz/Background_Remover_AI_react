import { useState } from "react";
import { assets } from "../assets/assets";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut, useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Menubar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const {openSignIn, openSignUp} = useClerk();
    const {user} = useUser();

    const openRegister = () => {
        setMenuOpen(false);
        openSignUp({});
    }

    const openLogIn = () => {
        setMenuOpen(false);
        openSignIn({});
    }

    return (
        <nav className="bh-white px-8 py-4 flex justify-between items-center">
            {/* Left Side: Logo + Text */}
            <Link className="flex items-center space-x-2" to="/">
                <img src={assets.logo} alt="logo" className="h-8 w-8 object-contain cursor-pointer" />
                <span className="text-2xl font-semibold text-indigo-700 cursor-pointer">
                    bgremoval.<span className="text-gray-400 cursor-pointer">ai</span>
                </span>
            </Link>

            {/* Right Side: Login + Signup */}
            <div className="hidden md:flex items-center space-x-4">
                <SignedOut>
                    <button
                        onClick={openLogIn} 
                        className="text-gray-700 hover:text-indigo-700 font-medium cursor-pointer">
                            Login
                    </button>
                    <button
                        onClick={openRegister} 
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer font-medium px-4 py-2 rounded-full transition-all">
                            Sign up
                    </button>
                </SignedOut>
                <SignedIn>
                    <div className="flex items-center gap-2 sm-gap-3">
                        <button className="flex items-center gap-2 bg-blue-100 px-4 sm:px-5 py-1 5 sm:py-2 5 rounded-full hover:scale-105 transition-all duration-500 cursor-pointer">
                            <img src={assets.credits} alt="credits" height={24} width={24} />
                            <p className="text-xs sm:text-sm font-medium text-gray-600">
                                Credits: 0
                            </p>
                        </button>
                        <p className="text-gray-600 max-sm:hidden">
                            Hi, {user?.fullName}
                        </p>
                    </div>
                    <UserButton />
                </SignedIn>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex md:hidden border border-gray-200">
                <button onClick={() => setMenuOpen(!menuOpen)} className="cursor-pointer">
                    {menuOpen ? <X size={28}/> : <Menu size={28}/>}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="absolute top-16 right-8 bg-white shadow-md flex flex-col p-4 space-y-4 w-40">
                    <SignedOut>
                        <button
                            onClick={openLogIn} 
                            className="text-gray-700 hover:text-indigo-700 font-medium cursor-pointer">
                                Login
                        </button>
                        <button
                            onClick={openRegister} 
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-full text-center cursor-pointer">
                                Sign up
                        </button>
                    </SignedOut>
                    <SignedIn>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <button className="flex items-center gap-2 bg-blue-100 px-4 py-1 5 sm:py-2 5 rounded-full hover:scale-105 transition-all duration-500 cursor-pointer">
                                <img src={assets.credits} alt="credits" height={24} width={24} />
                                <p className="text-xs sm:text-sm font-medium text-gray-600">
                                    Credits: 0
                                </p>
                            </button>
                        </div>
                        <UserButton />
                    </SignedIn>
                </div>
            )}
        </nav>
    )
}

export default Menubar;