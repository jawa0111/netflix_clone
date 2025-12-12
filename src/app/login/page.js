"use client";

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [variant, setVariant] = useState('login');
    const [error, setError] = useState('');
    const router = useRouter();

    const toggleVariant = () => {
        setVariant((current) => current === 'login' ? 'register' : 'login');
    }

    const login = async () => {
        try {
            await axios.post('/api/auth/login', {
                email,
                password
            });
            router.push('/');
        } catch (error) {
            console.error(error);
            setError(error.response?.data?.error || 'Something went wrong');
        }
    }

    const register = async () => {
        try {
            await axios.post('/api/auth/register', {
                email,
                password
            });
            login();
        } catch (error) {
            console.error(error);
            setError(error.response?.data?.error || 'Something went wrong');
        }
    }

    return (
        <div className="relative h-screen w-full bg-[url('/images/hero.jpg')] bg-no-repeat bg-center bg-fixed bg-cover">
            <div className="bg-black/50 w-full h-full lg:bg-opacity-50">
                <nav className="px-12 py-5">
                    <h1 className="text-netflix-red text-4xl font-bold cursor-pointer">NETMIRROR</h1>
                </nav>
                <div className="flex justify-center">
                    <div className="bg-black/70 px-16 py-16 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                        <h2 className="text-white text-4xl mb-8 font-semibold">
                            {variant === 'login' ? 'Sign in' : 'Register'}
                        </h2>
                        <div className="flex flex-col gap-4">
                            <input
                                id="email"
                                type="email"
                                placeholder="Email or phone number"
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                className="
                  block rounded-md px-6 pt-6 pb-1 w-full text-md text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0 peer
                "
                            />
                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                className="
                  block rounded-md px-6 pt-6 pb-1 w-full text-md text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0 peer
                "
                            />
                        </div>
                        {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
                        <button
                            onClick={variant === 'login' ? login : register}
                            className="bg-netflix-red py-3 text-white rounded-md w-full mt-10 hover:bg-red-700 transition"
                        >
                            {variant === 'login' ? 'Login' : 'Sign up'}
                        </button>
                        <p className="text-neutral-500 mt-12">
                            {variant === 'login' ? 'First time using Netmirror?' : 'Already have an account?'}
                            <span onClick={toggleVariant} className="text-white ml-1 hover:underline cursor-pointer">
                                {variant === 'login' ? 'Create an account' : 'Login'}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
