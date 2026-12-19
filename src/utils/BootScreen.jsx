import { useEffect, useRef } from 'react';
import { startBoot } from './bootAnimation';
import './BootScreen.css';

export default function BootScreen({ onComplete }) {
    const canvas = useRef(null);
    const status = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const skip = setTimeout(onComplete, 0);
            return () => clearTimeout(skip);
        }

        const skip = event => {
            if (event.key === 'Escape') onComplete();
        };
        const stop = startBoot(canvas.current, status.current, onComplete);
        window.addEventListener('keydown', skip);
        return () => {
            stop();
            window.removeEventListener('keydown', skip);
        };
    }, [onComplete]);

    return (
        <div className="boot-screen">
            <canvas ref={canvas} aria-hidden="true" />
            <div className="boot-command" role="status">
                <span aria-hidden="true">&gt;_ </span>
                <span ref={status}>INITIALIZING</span>
            </div>
            <button type="button" onClick={onComplete}>SKIP INTRO <span aria-hidden="true">»</span></button>
        </div>
    );
}
