'use client';
import Download from '@/components/Download';
import Modal from '@/components/Modal';
import { useState } from 'react';
import type { Game } from '@/app/types';

export default function GameControll({ game }: { game: Game; }) {

    const [isOpen, setIsOpen] = useState<Boolean>(false);

    const handleClick = (game: Game) => {
        setIsOpen(true);
    };

    return (
        <>
            <Download onClick={() => handleClick(game)} />
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}