"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from '@/lib/tmdb';
import { useModal } from '@/hooks/useModal';
import Navbar from '@/components/Navbar';

const SearchPage = () => {
    const searchParams = useSearchParams();
    const query = searchParams.get('q');
    const [movies, setMovies] = useState([]);
    const { openModal } = useModal();

    useEffect(() => {
        if (query) {
            async function fetchMovies() {
                try {
                    const request = await axios.get(`/search/multi?query=${query}&api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`);
                    setMovies(request.data.results);
                } catch (error) {
                    console.error(error);
                }
            }
            fetchMovies();
        }
    }, [query]);

    return (
        <div className="relative min-h-screen bg-zinc-900">
            <Navbar />
            <div className="pt-28 px-4 md:px-16 pb-16">
                <h2 className="text-2xl font-semibold mb-4 text-white">
                    Results for "{query}"
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {movies.map((movie) => (
                        movie.backdrop_path && (
                            <div
                                key={movie.id}
                                className="relative group cursor-pointer transition duration-200 ease-out hover:scale-105"
                                onClick={() => openModal(movie)}
                            >
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                                    alt={movie.title || movie.name}
                                    className="rounded-md object-cover w-full h-full"
                                />
                                <div className="opacity-0 group-hover:opacity-100 absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent rounded-b-md">
                                    <p className="text-white text-xs font-bold text-center">
                                        {movie.title || movie.name}
                                    </p>
                                </div>
                            </div>
                        )
                    ))}
                </div>
                {movies.length === 0 && (
                    <div className="text-white text-center mt-10 text-xl text-gray-400">
                        No results found.
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchPage;
