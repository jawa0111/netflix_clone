"use client";

import { useEffect, useState } from 'react';
import { useModal } from '../hooks/useModal';
import { FaPlay, FaTimes } from 'react-icons/fa';
import { AiOutlinePlus } from 'react-icons/ai';
import { BsHandThumbsUp } from 'react-icons/bs';
import ReactPlayer from 'react-player';
import axios from 'axios';

const Modal = () => {
    const { isOpen, movie, closeModal } = useModal();
    const [trailer, setTrailer] = useState("");
    const [genres, setGenres] = useState([]);
    const [muted, setMuted] = useState(true);
    const [addedToList, setAddedToList] = useState(false);

    useEffect(() => {
        if (!movie) return;

        // Check if in list
        const list = JSON.parse(localStorage.getItem('myList')) || [];
        setAddedToList(list.find(item => item.id === movie.id));

        async function fetchMovie() {
            try {
                const { data } = await axios.get(
                    `https://api.themoviedb.org/3/${movie?.media_type === 'tv' ? 'tv' : 'movie'}/${movie?.id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&append_to_response=videos`
                );

                if (data?.videos) {
                    const index = data.videos.results.findIndex((element) => element.type === "Trailer");
                    setTrailer(data.videos.results[index]?.key);
                }
                if (data?.genres) {
                    setGenres(data.genres);
                }
            } catch (error) {
                console.log("Error fetching movie details", error);
            }
        }

        fetchMovie();
    }, [movie]);

    const handleList = () => {
        let list = JSON.parse(localStorage.getItem('myList')) || [];
        if (addedToList) {
            list = list.filter(item => item.id !== movie.id);
            setAddedToList(false);
        } else {
            list.push(movie);
            setAddedToList(true);
        }
        localStorage.setItem('myList', JSON.stringify(list));
    }

    if (!isOpen) return null;

    return (
        <div className="z-50 transition duration-300 bg-black/80 flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative w-auto mx-auto max-w-3xl rounded-md overflow-hidden bg-zinc-900 drop-shadow-md transform transition-all duration-300">
                <div className={`relative h-96 w-full ${!trailer && 'bg-[url(https://image.tmdb.org/t/p/original/' + movie?.backdrop_path + ')] bg-cover'}`}>
                    <div
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 flex items-center justify-center cursor-pointer z-10"
                        onClick={closeModal}
                    >
                        <FaTimes className="text-white w-6" />
                    </div>

                    <div className="absolute bottom-[5%] left-10">
                        <div className="flex flex-row gap-4 items-center mb-8">
                            <button className="bg-white text-black text-xs lg:text-lg font-semibold flex flex-row items-center hover:bg-[#e6e6e6] transition px-4 py-2 lg:px-6 lg:py-2 rounded-md">
                                <FaPlay className="mr-2" /> Play
                            </button>
                            <button
                                onClick={handleList}
                                className="border-2 border-gray-400 text-gray-400 font-bold w-10 h-10 rounded-full flex justify-center items-center hover:border-white hover:text-white transition"
                            >
                                {addedToList ? <FaTimes /> : <AiOutlinePlus />}
                            </button>
                            <button className="border-2 border-gray-400 text-gray-400 font-bold w-10 h-10 rounded-full flex justify-center items-center hover:border-white hover:text-white transition">
                                <BsHandThumbsUp />
                            </button>
                        </div>
                    </div>

                    {trailer && (
                        <ReactPlayer
                            url={`https://www.youtube.com/watch?v=${trailer}`}
                            width="100%"
                            height="100%"
                            playing
                            muted
                        />
                    )}
                </div>

                <div className="px-12 py-8 text-white">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="w-[70%]">
                            <div className="flex flex-row items-center gap-2 mb-4">
                                <p className="text-green-400 font-semibold max-w-[200px]">
                                    {Math.round(movie?.vote_average * 10)}% Match
                                </p>
                                <p className="font-light">
                                    {movie?.release_date || movie?.first_air_date}
                                </p>
                                <div className="border border-white/40 px-2 rounded text-xs">
                                    HD
                                </div>
                            </div>
                            <p className="text-white text-lg font-light">
                                {movie?.overview}
                            </p>
                        </div>
                        <div className="w-[30%] flex flex-col gap-2">
                            <p className="text-[#808080] text-sm">
                                <span className="text-[#808080]">Genres: </span>
                                {genres.map((g) => g.name).join(', ')}
                            </p>
                            <p className="text-[#808080] text-sm">
                                <span className="text-[#808080]">Original Language: </span>
                                {movie?.original_language}
                            </p>
                            <p className="text-[#808080] text-sm">
                                <span className="text-[#808080]">Total Votes: </span>
                                {movie?.vote_count}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Modal;
