import type { ReactNode } from 'react';
type ButtonProps = {
    onClick: () => void;
    className?: string;
    children: ReactNode;
};

export default function Button({ onClick, className = '', children }: ButtonProps) {
    return (
        <button onClick={onClick} className={`bg-black inline-block py-2 px-3 rounded-xl font-bold text-white ${className}`}>{children}</button>
    );
}