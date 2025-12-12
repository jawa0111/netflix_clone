"use client";

import { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [movie, setMovie] = useState(null);

    const openModal = (movie) => {
        setMovie(movie);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setMovie(null);
    };

    return (
        <ModalContext.Provider value={{ isOpen, movie, openModal, closeModal }}>
            {children}
        </ModalContext.Provider>
    );
};

export const useModal = () => useContext(ModalContext);
