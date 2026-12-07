'use client';
import Download from '@/components/Download';
import Modal from '@/components/Modal';
import { useState } from 'react';
import type { Game } from '@/app/types';

export default function GameControll({ gameId }: { gameId: Game; }) {

    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleClick = async (gameId: Game) => {
        setIsOpen(true);

        try {
            
            const response = await fetch('/api/game-download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ gameId })
            })

            if (!response.ok) {
                throw new Error('Download tracking failed.');
            }

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Download onClick={() => handleClick(gameId)} />
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}