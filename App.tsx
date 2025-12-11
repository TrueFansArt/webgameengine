import React, { useState, useMemo } from 'react';
import { WorldViewport } from './components/WorldViewport';
import { GameUI } from './components/GameUI';
import { DevTools } from './components/DevTools';
import { RealmEngine } from './engine/Core';
import { useGame } from './hooks/useGame';

const App: React.FC = () => {
    console.log("App component rendering...");
    // Mode State
    const [mode, setMode] = useState<'play' | 'dev'>('play');
    console.log("Current mode:", mode);
    
    // Game Logic Hook
    // We instantiate it here so state persists if we toggle modes (though currently GameUI re-mounts)
    // To persist state across modes strictly, GameUI structure would handle DevTools overlay differently,
    // but for this structure, the hook instance is tied to App lifecycle.
    const game = useGame();
    console.log("useGame hook initialized:", game);
    
    // Engine Instance (Singleton-ish for the App lifetime)
    const engine = useMemo(() => {
        console.log("Creating RealmEngine instance...");
        const instance = new RealmEngine();
        console.log("RealmEngine instance created:", instance);
        return instance;
    }, []);

    return (
        <div className="w-screen h-screen relative bg-black overflow-hidden select-none">
            {/* 3D Viewport Layer (Background) */}
            <div className="absolute inset-0 z-0">
                <WorldViewport engine={engine} />
            </div>

            {/* Mode Switcher (Always Visible) */}
            <div className="absolute top-4 right-4 z-50 flex bg-slate-900 rounded-lg border border-slate-600 p-1 shadow-xl">
                <button 
                    onClick={() => setMode('play')}
                    className={`px-4 py-1 rounded text-sm font-bold transition ${mode === 'play' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                    PLAY
                </button>
                <button 
                    onClick={() => setMode('dev')}
                    className={`px-4 py-1 rounded text-sm font-bold transition ${mode === 'dev' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                    DEV
                </button>
            </div>

            {/* UI Layer */}
            {mode === 'play' ? (
                <GameUI game={game} />
            ) : (
                <DevTools engine={engine} />
            )}
        </div>
    );
};

export default App;