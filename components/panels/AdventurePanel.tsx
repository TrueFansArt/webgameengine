import React from 'react';
import { PlayerState } from '../../types';

interface Props {
    player: PlayerState;
    onAdventure: (name: string, diff: number, cost: number) => void;
}

const LOCATIONS = [
    { name: 'Enchanted Forest', diff: 1, cost: 0, color: 'emerald' },
    { name: 'Crumbling Ruins', diff: 2, cost: 20, color: 'stone' },
    { name: 'Shadow Realm', diff: 3, cost: 50, color: 'purple' },
    { name: 'Dragon Peak', diff: 5, cost: 200, color: 'red' },
];

export const AdventurePanel: React.FC<Props> = ({ player, onAdventure }) => {
    return (
        <div className="grid grid-cols-2 gap-4">
            {LOCATIONS.map((loc) => (
                <button 
                    key={loc.name}
                    onClick={() => onAdventure(loc.name, loc.diff, loc.cost)}
                    disabled={player.gold < loc.cost}
                    className={`
                        bg-${loc.color}-900/40 hover:bg-${loc.color}-800/60 
                        border border-${loc.color}-700 
                        p-4 rounded-lg text-left transition group relative overflow-hidden
                        disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                >
                    <div className={`text-${loc.color}-400 font-serif text-lg group-hover:text-${loc.color}-300 font-bold`}>
                        {loc.name}
                    </div>
                    <div className="text-slate-400 text-xs mt-2 flex justify-between">
                        <span>Difficulty: {'💀'.repeat(loc.diff)}</span>
                        <span className={player.gold < loc.cost ? 'text-red-500' : 'text-amber-400'}>
                            {loc.cost === 0 ? 'Free' : `${loc.cost} 🪙`}
                        </span>
                    </div>
                </button>
            ))}
        </div>
    );
};