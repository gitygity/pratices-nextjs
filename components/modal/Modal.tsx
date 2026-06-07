'use client'
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface Props  {
    children: React.ReactNode, onClose: () => void
};

function Modal({ children, onClose }: Props) {

    const [isMounted, setIsMounted] = useState(false)


    useEffect(() => {
        setIsMounted(true)
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()

        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            setIsMounted(false)
        }
    }, [])





    if (!isMounted) return null

    return createPortal(
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                className="bg-white p-6 rounded-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>, document.body
    );
};

export default Modal;
