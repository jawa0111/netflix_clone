"use client";

import { useEffect, useState } from 'react';
import { useModal } from '../hooks/useModal';
import axios from '../lib/tmdb';
import { requests } from '../lib/tmdb';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import { FaPlay } from 'react-icons/fa';

const Banner = () => {
    const [movie, setMovie] = useState(null);
    const { openModal } = useModal();

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(requests.fetchNetflixOriginals);
            setMovie(
                request.data.results[
                Math.floor(Math.random() * request.data.results.length - 1)
                ]
            );
            return request;
        }

        fetchData();
    }, []);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    if (!movie) return null;

    return (
        <header
            className="relative h-[56.25vw] object-contain text-white"
            style={{
                backgroundSize: 'cover',
                backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
                backgroundPosition: 'center center',
            }}
        >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-netflix-black" />

            <div className="ml-4 pt-[30%] md:ml-16 h-[190px]">
                <h1 className="text-2xl md:text-4xl lg:text-7xl font-bold pb-2">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>
                <div className="flex flex-row gap-3 mt-4">
                    <button
                        onClick={() => openModal(movie)}
                        className="banner__button bg-white text-black flex flex-row items-center px-4 py-2 rounded-md hover:bg-opacity-80 transition font-semibold"
                    >
                        <FaPlay className="mr-2" /> Play
                    </button>
                    <button
                        onClick={() => openModal(movie)}
                        className="banner__button bg-gray-500/70 text-white flex flex-row items-center px-4 py-2 rounded-md hover:bg-opacity-50 transition font-semibold"
                    >
                        <AiOutlineInfoCircle className="mr-2" /> More Info
                    </button>
                </div>
                <p className="w-full md:max-w-[70%] lg:max-w-[35%] text-xs md:text-sm lg:text-lg mt-4 shadow-md drop-shadow-xl font-medium text-gray-200">
                    {truncate(movie?.overview, 150)}
                </p>
            </div>
        </header>
    );
}

export default Banner;
