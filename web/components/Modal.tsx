'use client';
import { useEffect, useRef } from 'react';
import Button from './Button';

export default function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void; }) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (isOpen) {
            dialogRef.current?.showModal();
        } else {
            dialogRef.current?.close();
        }
    }, [isOpen]);

    return (
        <dialog className="max-w-xl backdrop:bg-black/50 bg-white text-lg text-black rounded-xl p-6 m-auto" ref={dialogRef} onClose={onClose}>
            <p>
                Whoops! You’ve caught us tinkering. <span className="text-2xl">🤖🔧</span>
            </p>
            <p className="mt-4">
                Looks like this game isn’t ready to leave the workshop just yet!
            </p>
            <p className="mt-4">
                As much as we’d love to send it off to your device, TinkerBot games are currently imaginary creations. No downloads, no installations — just a whole lot of imagination.
            </p>
            <p className="mt-4 mb-6">
                Thanks for stopping by. Keep tinkering!
            </p>
            <Button onClick={onClose}>
                OK
            </Button>
        </dialog>
    );
}