"use client";

import { useEffect, useState, useRef } from 'react';
import axios from '../lib/tmdb';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import { useModal } from '../hooks/useModal';

const Row = ({ title, fetchUrl, isLargeRow = false }) => {
    const [movies, setMovies] = useState([]);
    const rowRef = useRef(null);
    const [moved, setMoved] = useState(false);
    const { openModal } = useModal();

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            setMovies(request.data.results);
            return request;
        }

        fetchData();
    }, [fetchUrl]);

    const handleClick = (direction) => {
        setMoved(true);
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left'
                ? scrollLeft - clientWidth / 2
                : scrollLeft + clientWidth / 2;

            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    }

    const base_url = "https://image.tmdb.org/t/p/original/";

    return (
        <div className="space-y-0.5 md:space-y-2 px-4 md:px-16 my-8 group">
            <h2 className="w-56 cursor-pointer text-sm font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-2xl">
                {title}
            </h2>

            <div className="relative group md:-ml-2">
                <BsChevronLeft
                    onClick={() => handleClick("left")}
                    className={`absolute top-0 bottom-0 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100 ${!moved && 'hidden'}`}
                    color='white'
                />

                <div
                    ref={rowRef}
                    className="flex items-center space-x-2.5 overflow-x-scroll scrollbar-hide md:space-x-2.5 md:p-2"
                >
                    {movies.map((movie) => (
                        ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
                            <div
                                key={movie.id}
                                onClick={() => openModal(movie)}
                                className={`relative h-28 min-w-[180px] cursor-pointer transition duration-200 ease-out md:h-36 md:min-w-[260px] md:hover:scale-105 ${isLargeRow && "h-64 min-w-[200px] md:h-80 md:min-w-[300px]"}`}
                            >
                                <img
                                    className="rounded-sm object-cover md:rounded"
                                    src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                                    alt={movie.name}
                                    style={{ height: '100%', width: '100%' }}
                                    loading="lazy"
                                />
                            </div>
                        )
                    ))}
                </div>

                <BsChevronRight
                    onClick={() => handleClick("right")}
                    className="absolute top-0 bottom-0 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100"
                    color='white'
                />
            </div>
        </div>
    );
}

export default Row;
