import React from 'react';
import { GameItem, PlayerState } from '../../types';
import { ItemSlot } from '../ItemSlot';

interface Props {
    player: PlayerState;
    onBuy: (cost: number, type: 'mystery') => void;
    onSell: (item: GameItem) => void;
}

export const MarketPanel: React.FC<Props> = ({ player, onBuy, onSell }) => {
    const mysteryCost = 100 + (player.level * 50);

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center text-center">
                    <div className="text-4xl mb-2">📦</div>
                    <h3 className="text-amber-400 font-serif font-bold">Mystery Box</h3>
                    <p className="text-slate-400 text-xs mb-3">Contains a random item suited for your level.</p>
                    <button 
                        onClick={() => onBuy(mysteryCost, 'mystery')}
                        disabled={player.gold < mysteryCost}
                        className="bg-amber-700 hover:bg-amber-600 disabled:bg-slate-700 text-white px-4 py-1 rounded text-sm transition w-full"
                    >
                        Buy for {mysteryCost} 🪙
                    </button>
                </div>
                
                <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center text-center opacity-50">
                    <div className="text-4xl mb-2">🧪</div>
                    <h3 className="text-purple-400 font-serif font-bold">Elixir</h3>
                    <p className="text-slate-400 text-xs mb-3">Restores health (Coming Soon)</p>
                    <button disabled className="bg-slate-700 text-slate-500 px-4 py-1 rounded text-sm w-full cursor-not-allowed">
                        Out of Stock
                    </button>
                </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0 bg-slate-950/20 rounded p-4 border border-slate-800">
                <h3 className="text-slate-400 font-serif border-b border-slate-700 pb-2 mb-2 flex justify-between">
                    <span>Sell Items</span>
                    <span className="text-xs text-amber-600">Click to Sell</span>
                </h3>
                <div className="overflow-y-auto scrollbar-fantasy grid grid-cols-6 gap-2">
                    {player.inventory.map(item => (
                        <div key={item.id} className="relative group">
                            <ItemSlot 
                                item={item} 
                                onClick={() => onSell(item)}
                            />
                            <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/40 transition-colors pointer-events-none rounded flex items-center justify-center">
                                <span className="text-white opacity-0 group-hover:opacity-100 font-bold drop-shadow-md text-xs">
                                    +{item.value}g
                                </span>
                            </div>
                        </div>
                    ))}
                    {player.inventory.length === 0 && <div className="col-span-6 text-slate-600 italic text-center py-4">Nothing to sell.</div>}
                </div>
            </div>
        </div>
    );
};