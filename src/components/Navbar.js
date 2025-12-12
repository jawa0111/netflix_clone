"use client";

import { useEffect, useState, useCallback } from 'react';
import { BsBell, BsSearch, BsChevronDown } from 'react-icons/bs';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import axios from 'axios';

const Navbar = () => {
    const [showBackground, setShowBackground] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 66) {
                setShowBackground(true);
            } else {
                setShowBackground(false);
            }
        }

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearchSubscribe = (e) => {
        e.preventDefault();
        if (searchQuery) {
            router.push(`/search?q=${searchQuery}`);
        }
    }

    const handleSignOut = async () => {
        await axios.post('/api/auth/logout');
        router.push('/login');
    }

    return (
        <nav className={`fixed w-full z-40 transition duration-500 ${showBackground ? 'bg-zinc-900/90' : ''}`}>
            <div className="px-4 md:px-16 py-6 flex flex-row items-center transition duration-500">
                <h1 onClick={() => router.push('/')} className="text-netflix-red text-2xl lg:text-3xl font-bold cursor-pointer mr-auto">NETMIRROR</h1>

                <div className="flex-row ml-8 gap-7 hidden lg:flex text-white text-sm font-light">
                    <div onClick={() => router.push('/')} className="cursor-pointer hover:text-gray-300 transition font-normal">Home</div>
                    <div className="cursor-pointer hover:text-gray-300 transition">Series</div>
                    <div className="cursor-pointer hover:text-gray-300 transition">Films</div>
                    <div className="cursor-pointer hover:text-gray-300 transition">New & Popular</div>
                    <div onClick={() => router.push('/mylist')} className="cursor-pointer hover:text-gray-300 transition">My List</div>
                </div>

                <div className="flex flex-row ml-auto gap-7 items-center">
                    <div className="flex items-center gap-2">
                        <div className={`transition-all duration-300 border border-white bg-black/50 ${showSearch ? 'w-60 px-3 opacity-100' : 'w-0 opacity-0 border-0'} overflow-hidden flex items-center`}>
                            <BsSearch className="text-white mr-2 shrink-0 my-1.5" />
                            <form onSubmit={handleSearchSubscribe}>
                                <input
                                    className="bg-transparent text-white focus:outline-none text-sm w-full"
                                    placeholder="Titles, people, genres"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onBlur={() => !searchQuery && setShowSearch(false)}
                                />
                            </form>
                        </div>
                        {!showSearch && (
                            <div onClick={() => setShowSearch(true)} className="text-gray-200 hover:text-gray-300 cursor-pointer">
                                <BsSearch />
                            </div>
                        )}
                    </div>

                    <div className="text-gray-200 hover:text-gray-300 cursor-pointer">
                        <BsBell />
                    </div>

                    <div className="flex flex-row items-center gap-2 cursor-pointer relative group">
                        <div className="w-6 h-6 lg:w-10 lg:h-10 rounded-md overflow-hidden">
                            <img src={user?.image || "/images/default-slate.png"} alt="Profile" />
                        </div>
                        <BsChevronDown className={`text-white transition ${showBackground ? 'rotate-180' : 'rotate-0'}`} />

                        <div className="bg-black/90 absolute top-full right-0 w-32 mt-2 p-2 rounded shadow-xl invisible group-hover:visible border border-gray-800">
                            <div className="text-white text-sm hover:underline cursor-pointer" onClick={handleSignOut}>
                                Sign out
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
