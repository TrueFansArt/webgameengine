import React, { useState } from 'react';
import { GameItem } from '../../types';
import { ItemSlot } from '../ItemSlot';
import { RARITIES } from '../../constants';

interface Props {
    inventory: GameItem[];
    onForge: (item1: GameItem, item2: GameItem) => void;
}

export const ForgePanel: React.FC<Props> = ({ inventory, onForge }) => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const handleSelect = (item: GameItem) => {
        if (selectedIds.includes(item.id)) {
            setSelectedIds(prev => prev.filter(id => id !== item.id));
        } else {
            if (selectedIds.length < 2) {
                // Check rarity match if one is already selected
                if (selectedIds.length === 1) {
                    const firstItem = inventory.find(i => i.id === selectedIds[0]);
                    if (firstItem && firstItem.rarity !== item.rarity) {
                        alert("You must select items of the same rarity!");
                        return;
                    }
                }
                setSelectedIds(prev => [...prev, item.id]);
            }
        }
    };

    const item1 = inventory.find(i => i.id === selectedIds[0]);
    const item2 = inventory.find(i => i.id === selectedIds[1]);
    
    const canForge = item1 && item2 && item1.rarity === item2.rarity;
    const chance = canForge ? (RARITIES[item1.rarity].forgeChance * 100).toFixed(1) : 0;

    const handleForgeClick = () => {
        if (canForge) {
            onForge(item1, item2);
            setSelectedIds([]);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-center items-center gap-8 p-6 bg-slate-950/30 rounded-lg mb-4">
                <div className="text-center">
                    <div className="mb-2 text-slate-400 text-sm">Material 1</div>
                    <ItemSlot item={item1} />
                </div>
                <div className="text-4xl text-amber-600 animate-pulse">+</div>
                <div className="text-center">
                    <div className="mb-2 text-slate-400 text-sm">Material 2</div>
                    <ItemSlot item={item2} />
                </div>
                <div className="h-16 w-px bg-slate-700 mx-4"></div>
                <button 
                    onClick={handleForgeClick}
                    disabled={!canForge}
                    className={`
                        px-6 py-3 rounded font-serif text-lg font-bold border-2 transition-all
                        ${canForge 
                            ? 'bg-amber-700 border-amber-500 text-white hover:bg-amber-600 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                            : 'bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed'}
                    `}
                >
                    Forge
                    {canForge && <div className="text-xs font-sans font-normal mt-1 opacity-80">{chance}% Chance</div>}
                </button>
            </div>

            <h3 className="text-slate-400 font-serif border-b border-slate-700 pb-2 mb-2">Select Materials</h3>
            <div className="flex-1 overflow-y-auto scrollbar-fantasy pr-2">
                <div className="grid grid-cols-6 gap-2">
                    {inventory.map(item => (
                        <ItemSlot 
                            key={item.id} 
                            item={item} 
                            onClick={() => handleSelect(item)}
                            isSelected={selectedIds.includes(item.id)}
                            className={selectedIds.includes(item.id) ? '' : 'opacity-80 hover:opacity-100'}
                        />
                    ))}
                </div>
                {inventory.length === 0 && <div className="text-slate-600 italic p-4 text-center">Inventory is empty.</div>}
            </div>
        </div>
    );
};