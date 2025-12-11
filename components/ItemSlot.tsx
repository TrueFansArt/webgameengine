import React from 'react';
import { GameItem } from '../types';
import { RARITIES } from '../constants';

interface ItemSlotProps {
    item?: GameItem | null;
    onClick?: () => void;
    isSelected?: boolean;
    showLevel?: boolean;
    className?: string;
}

export const ItemSlot: React.FC<ItemSlotProps> = ({ item, onClick, isSelected, showLevel = false, className = '' }) => {
    // Empty Slot
    if (!item) {
        return (
            <div 
                onClick={onClick}
                className={`w-16 h-16 border-2 border-slate-700 bg-slate-800/50 rounded-md flex items-center justify-center text-slate-600 cursor-default ${className}`}
            >
                <div className="w-2 h-2 rounded-full bg-slate-700/50" />
            </div>
        );
    }

    const rarity = RARITIES[item.rarity];

    return (
        <div 
            onClick={onClick}
            className={`
                w-16 h-16 border-2 rounded-md relative cursor-pointer transition-all hover:scale-105 flex items-center justify-center bg-slate-800
                ${isSelected ? 'ring-2 ring-white scale-105 z-10' : ''}
                ${rarity.borderColor}
                ${item.rarity >= 6 ? 'anim-mythic' : ''}
                ${className}
            `}
            title={`${item.name} | Value: ${item.value}g`}
        >
            <span className="text-3xl filter drop-shadow-md select-none">{item.icon}</span>
            
            {/* Level/Stack Indicator */}
            {showLevel && (
                <div className="absolute -bottom-1 -right-1 bg-slate-900 text-[10px] text-slate-300 px-1.5 py-0.5 rounded border border-slate-600">
                    {rarity.name.substring(0, 1)}
                </div>
            )}

            {/* Selection Overlay */}
            {isSelected && (
                <div className="absolute inset-0 bg-white/10 rounded-sm pointer-events-none" />
            )}
        </div>
    );
};