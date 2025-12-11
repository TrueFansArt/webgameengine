import React, { useState } from 'react';
import { PlayerState, GameItem, ItemType } from '../types';
import { RARITIES } from '../constants';
import { useGame } from '../hooks/useGame';
import { ItemSlot } from './ItemSlot';
import { AdventurePanel } from './panels/AdventurePanel';
import { ForgePanel } from './panels/ForgePanel';
import { MarketPanel } from './panels/MarketPanel';

interface Props {
    game: ReturnType<typeof useGame>;
}

export const GameUI: React.FC<Props> = ({ game }) => {
    const { player, logs, actions } = game;
    const [activeTab, setActiveTab] = useState<'adventure' | 'forge' | 'market'>('adventure');

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 z-10">
            {/* Top Bar */}
            <div className="pointer-events-auto bg-slate-900/95 border border-slate-600 rounded-lg p-3 flex items-center justify-between shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-6">
                    <h1 className="text-2xl font-serif text-amber-500 font-bold tracking-wider">Realm of the Absolute</h1>
                    <div className="h-8 w-px bg-slate-700"></div>
                    <div className="flex flex-col w-48">
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Level {player.level}</span>
                            <span>{player.exp} / {player.expToLevel} XP</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <div 
                                className="h-full bg-gradient-to-r from-amber-700 to-amber-500 transition-all duration-500" 
                                style={{ width: `${(player.exp / player.expToLevel) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex gap-6 text-lg font-serif">
                    <div className="text-amber-400 drop-shadow-md flex items-center gap-2" title="Gold">
                        <span>🪙</span> {player.gold.toLocaleString()}
                    </div>
                    <div className="text-purple-400 drop-shadow-md flex items-center gap-2" title="Essence (From failed forges)">
                        <span>✨</span> {player.essence.toLocaleString()}
                    </div>
                    <div className="text-cyan-400 drop-shadow-md flex items-center gap-2" title="Crystals">
                        <span>💎</span> {player.crystals.toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Middle Section */}
            <div className="flex flex-1 gap-4 py-4 min-h-0">
                
                {/* Character Sheet (Left) */}
                <div className="pointer-events-auto w-72 bg-slate-900/95 border border-slate-600 rounded-lg p-4 flex flex-col gap-4 shadow-xl backdrop-blur-sm overflow-y-auto scrollbar-fantasy">
                    <h2 className="text-center font-serif text-slate-300 border-b border-slate-700 pb-2 text-lg">Equipment</h2>
                    <div className="grid grid-cols-2 gap-3 place-items-center py-2">
                        <ItemSlot item={player.equipment.helmet} onClick={() => player.equipment.helmet && actions.unequipItem('helmet')} />
                        <ItemSlot item={player.equipment.amulet} onClick={() => player.equipment.amulet && actions.unequipItem('amulet')} />
                        <ItemSlot item={player.equipment.weapon} onClick={() => player.equipment.weapon && actions.unequipItem('weapon')} />
                        <ItemSlot item={player.equipment.shield} onClick={() => player.equipment.shield && actions.unequipItem('shield')} />
                        <ItemSlot item={player.equipment.armor} onClick={() => player.equipment.armor && actions.unequipItem('armor')} />
                        <ItemSlot item={player.equipment.ring} onClick={() => player.equipment.ring && actions.unequipItem('ring')} />
                    </div>
                    <div className="mt-auto space-y-2 text-sm bg-slate-950/50 p-3 rounded border border-slate-800">
                        <div className="flex justify-between text-red-400 border-b border-slate-800 pb-1"><span>PWR (Power)</span><span className="font-mono">{player.stats.power}</span></div>
                        <div className="flex justify-between text-blue-400 border-b border-slate-800 pb-1"><span>DEF (Defense)</span><span className="font-mono">{player.stats.defense}</span></div>
                        <div className="flex justify-between text-purple-400 border-b border-slate-800 pb-1"><span>MAG (Magic)</span><span className="font-mono">{player.stats.magic}</span></div>
                        <div className="flex justify-between text-amber-400"><span>LCK (Luck)</span><span className="font-mono">{player.stats.luck}</span></div>
                    </div>
                    <div className="text-center text-xs text-slate-500 italic">Click item to unequip</div>
                </div>

                {/* Main Action Panel (Center) */}
                <div className="pointer-events-auto flex-1 bg-slate-900/95 border border-slate-600 rounded-lg flex flex-col shadow-xl backdrop-blur-sm overflow-hidden">
                    <div className="flex border-b border-slate-700 bg-slate-950/30">
                        {(['adventure', 'forge', 'market'] as const).map(tab => (
                            <button 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`
                                    flex-1 p-3 font-serif capitalize text-lg transition-all
                                    ${activeTab === tab 
                                        ? 'bg-slate-800/80 text-amber-400 border-b-2 border-amber-500 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.2)]' 
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'}
                                `}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    
                    <div className="p-4 flex-1 overflow-y-auto scrollbar-fantasy relative">
                        {activeTab === 'adventure' && (
                            <AdventurePanel player={player} onAdventure={actions.adventure} />
                        )}
                        {activeTab === 'forge' && (
                            <ForgePanel inventory={player.inventory} onForge={actions.forgeItems} />
                        )}
                        {activeTab === 'market' && (
                            <MarketPanel player={player} onBuy={actions.buyItem} onSell={actions.sellItem} />
                        )}
                    </div>
                </div>

                {/* Inventory (Right) */}
                <div className="pointer-events-auto w-72 bg-slate-900/95 border border-slate-600 rounded-lg p-4 flex flex-col shadow-xl backdrop-blur-sm">
                     <h2 className="text-center font-serif text-slate-300 border-b border-slate-700 pb-2 mb-4 flex justify-between items-end">
                        <span>Inventory</span>
                        <span className="text-xs text-slate-500">{player.inventory.length}/{player.maxInventory}</span>
                    </h2>
                    <div className="grid grid-cols-4 gap-2 overflow-y-auto scrollbar-fantasy content-start pr-1 min-h-0 flex-1">
                        {player.inventory.map((item) => (
                            <ItemSlot 
                                key={item.id} 
                                item={item} 
                                onClick={() => actions.equipItem(item)}
                                showLevel
                            />
                        ))}
                        {/* Fill empty slots visually */}
                        {Array.from({ length: Math.max(0, player.maxInventory - player.inventory.length) }).map((_, i) => (
                            <ItemSlot key={`empty-${i}`} />
                        ))}
                    </div>
                    <div className="text-center text-xs text-slate-500 italic mt-2">Click item to equip</div>
                </div>
            </div>

            {/* Bottom Log */}
            <div className="pointer-events-auto h-32 bg-slate-900/95 border border-slate-600 rounded-lg p-3 overflow-y-auto scrollbar-fantasy shadow-lg backdrop-blur-sm">
                <div className="font-mono text-xs space-y-1.5">
                    {logs.map((log, i) => (
                        <div key={i} className="text-slate-300 border-l-2 border-slate-600 pl-2 opacity-90 hover:opacity-100 hover:border-amber-500 hover:bg-slate-800/30 transition-colors">
                            <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};