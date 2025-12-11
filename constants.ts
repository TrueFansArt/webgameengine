import { RarityDef, ItemType } from './types';

export const RARITIES: Record<number, RarityDef> = {
    0: { id: 0, name: 'Junk', color: '#6b7280', twColor: 'text-gray-500', borderColor: 'border-gray-500', basePrice: 5, forgeChance: 0.8 },
    1: { id: 1, name: 'Common', color: '#d1d5db', twColor: 'text-gray-300', borderColor: 'border-gray-300', basePrice: 20, forgeChance: 0.7 },
    2: { id: 2, name: 'Uncommon', color: '#22c55e', twColor: 'text-green-500', borderColor: 'border-green-500', basePrice: 75, forgeChance: 0.55 },
    3: { id: 3, name: 'Rare', color: '#3b82f6', twColor: 'text-blue-500', borderColor: 'border-blue-500', basePrice: 250, forgeChance: 0.40 },
    4: { id: 4, name: 'Epic', color: '#a855f7', twColor: 'text-purple-500', borderColor: 'border-purple-500', basePrice: 1000, forgeChance: 0.25 },
    5: { id: 5, name: 'Legendary', color: '#f59e0b', twColor: 'text-amber-500', borderColor: 'border-amber-500', basePrice: 5000, forgeChance: 0.12 },
    6: { id: 6, name: 'Mythic', color: '#ef4444', twColor: 'text-red-500', borderColor: 'border-red-500', basePrice: 25000, forgeChance: 0.05 },
    7: { id: 7, name: 'Divine', color: '#06b6d4', twColor: 'text-cyan-500', borderColor: 'border-cyan-500', basePrice: 150000, forgeChance: 0.02 },
    8: { id: 8, name: 'Obsidian', color: '#8b5cf6', twColor: 'text-violet-500', borderColor: 'border-violet-500', basePrice: 1000000, forgeChance: 0.005 }
};

export const ITEM_TYPES: ItemType[] = ['weapon', 'helmet', 'shield', 'armor', 'amulet', 'ring'];

export const ITEM_ICONS: Record<ItemType, string[]> = {
    weapon: ['🗡️', '⚔️', '🔪', '🏹', '🪓', '🔱'],
    helmet: ['⛑️', '👑', '🎭', '🪖'],
    shield: ['🛡️'],
    armor: ['🦺', '👘', '🥋'],
    amulet: ['📿', '🔮', '💎'],
    ring: ['💍', '⭕', '🔵']
};

export const INITIAL_PLAYER_STATE: any = {
    level: 1,
    exp: 0,
    expToLevel: 100,
    gold: 1000,
    crystals: 50,
    essence: 10,
    stats: { power: 10, defense: 5, magic: 3, luck: 1 },
    equipment: {
        weapon: null, helmet: null, shield: null, armor: null, amulet: null, ring: null
    },
    inventory: [],
    maxInventory: 40
};