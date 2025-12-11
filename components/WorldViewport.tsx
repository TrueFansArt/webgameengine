import React, { useEffect, useRef } from 'react';
import { RealmEngine } from '../engine/Core';

interface Props {
    engine: RealmEngine;
}

export const WorldViewport: React.FC<Props> = ({ engine }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            engine.mount(containerRef.current);
            
            const handleResize = () => engine.resize();
            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
                engine.unmount();
            };
        }
    }, [engine]);

    return (
        <div 
            ref={containerRef} 
            className="w-full h-full bg-slate-900 overflow-hidden relative"
        />
    );
};