'use client';
import { useState, useEffect } from 'react';

export default function Footer() {

    const [currentYear, setCurrentYear] = useState<number>(2026);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCurrentYear(new Date().getFullYear());
    }, []);

    const copyrightYear = currentYear > 2026
        ? `2026-${currentYear}`
        : '2026';

    return (
        <footer className="mt-12 border-t-1 border-black">
            <p className="text-sm text-black mt-6">
                TinkerBot is a personal web development project showcasing fictional game products and original creative concepts.
            </p>
            <p className="text-sm text-black mt-2">
                The project explores modern frontend development, headless content management, dynamic content integration, and AI-assisted content generation through a custom-built game discovery experience.
            </p>
            <p className="text-sm text-black mt-2">
                All games, characters, and product ideas are fictional and created for this project. No actual games are available for purchase or download.
            </p>
            <p className="text-sm text-black font-bold mt-2">
                Built with Next.js · TypeScript · Sanity CMS · Tailwind CSS · ChatGPT Images
            </p>
            <p className="text-sm text-black mt-2">
                ©{copyrightYear} TinkerBot · Imaginary Games. Original Ideas.
            </p>
        </footer>
    );
}