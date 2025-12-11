import { ItemType, RarityId, GameItem, ItemStats } from '../types';
import { RARITIES, ITEM_TYPES, ITEM_ICONS } from '../constants';

const ITEM_PREFIXES: Record<number, string[]> = {
    0: ['Broken', 'Rusty', 'Cracked', 'Worn', 'Tattered'],
    1: ['Simple', 'Basic', 'Plain', 'Standard', 'Ordinary'],
    2: ['Fine', 'Quality', 'Sturdy', 'Reinforced', 'Polished'],
    3: ['Enchanted', 'Mystic', 'Arcane', 'Runic', 'Blessed'],
    4: ['Magnificent', 'Glorious', 'Exalted', 'Radiant', 'Majestic'],
    5: ['Legendary', 'Fabled', 'Heroic', 'Mythical', 'Ancient'],
    6: ['Mythic', 'Celestial', 'Ethereal', 'Primordial', 'Astral'],
    7: ['Divine', 'Sacred', 'Holy', 'Transcendent', 'Godforged'],
    8: ['Obsidian', 'Absolute', 'Void-Touched', 'Reality-Bending', 'Omnipotent']
};

const ITEM_NAMES: Record<ItemType, string[]> = {
    weapon: ['Sword', 'Axe', 'Mace', 'Staff', 'Dagger', 'Bow', 'Spear', 'Hammer'],
    helmet: ['Helm', 'Crown', 'Circlet', 'Hood', 'Mask', 'Visor', 'Headpiece'],
    shield: ['Shield', 'Buckler', 'Barrier', 'Ward', 'Aegis', 'Bulwark'],
    armor: ['Plate', 'Chainmail', 'Robe', 'Vest', 'Cuirass', 'Breastplate'],
    amulet: ['Amulet', 'Pendant', 'Talisman', 'Charm', 'Medallion', 'Locket'],
    ring: ['Ring', 'Band', 'Signet', 'Loop', 'Circle', 'Seal']
};

const ITEM_SUFFIXES: Record<number, string[]> = {
    0: ['of Despair', 'of the Fallen', 'of Ruin', 'of Decay'],
    1: ['of the Traveler', 'of the Guard', 'of Duty', 'of Service'],
    2: ['of Vigor', 'of Precision', 'of Resilience', 'of Insight'],
    3: ['of the Mage', 'of Thunder', 'of Frost', 'of Flame', 'of the Storm'],
    4: ['of the Champion', 'of Glory', 'of Valor', 'of Conquest'],
    5: ['of the Ancients', 'of Legend', 'of the Dragon', 'of Eternity'],
    6: ['of the Cosmos', 'of Infinity', 'of the Stars', 'of Creation'],
    7: ['of the Gods', 'of Divinity', 'of Heaven', 'of Ascension'],
    8: ['of the Absolute', 'of Reality', 'of Existence', 'of the Void', 'of Omnipotence']
};

// Robust UUID generator that works in non-secure contexts and older browsers
const generateUUID = (): string => {
    // Try to use native crypto if available and secure
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        try {
            return crypto.randomUUID();
        } catch (e) {
            console.warn('crypto.randomUUID failed, falling back to Math.random');
        }
    }
    
    // Fallback for non-secure contexts
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

export const generateItemStats = (rarity: number, type: ItemType): ItemStats => {
    const multiplier = 1 + rarity * 0.5;
    const stats: ItemStats = {};

    switch (type) {
        case 'weapon':
            stats.power = Math.floor((5 + Math.random() * 10) * multiplier);
            if (rarity >= 3) stats.magic = Math.floor((2 + Math.random() * 5) * multiplier);
            break;
        case 'helmet':
        case 'armor':
            stats.defense = Math.floor((3 + Math.random() * 8) * multiplier);
            if (rarity >= 4) stats.magic = Math.floor((1 + Math.random() * 3) * multiplier);
            break;
        case 'shield':
            stats.defense = Math.floor((5 + Math.random() * 10) * multiplier);
            break;
        case 'amulet':
            stats.magic = Math.floor((5 + Math.random() * 10) * multiplier);
            if (rarity >= 2) stats.luck = Math.floor((1 + Math.random() * 3) * multiplier);
            break;
        case 'ring':
            stats.luck = Math.floor((2 + Math.random() * 5) * multiplier);
            if (rarity >= 3) stats.power = Math.floor((2 + Math.random() * 4) * multiplier);
            break;
    }

    return stats;
};

export const generateItem = (targetRarity: number | null = null): GameItem => {
    console.log(`Generating item... Target Rarity: ${targetRarity}`);
    let rarity: RarityId = 0;

    if (targetRarity === null) {
        const roll = Math.random();
        if (roll < 0.35) rarity = 0;
        else if (roll < 0.60) rarity = 1;
        else if (roll < 0.80) rarity = 2;
        else if (roll < 0.92) rarity = 3;
        else if (roll < 0.97) rarity = 4;
        else if (roll < 0.99) rarity = 5;
        else if (roll < 0.997) rarity = 6;
        else if (roll < 0.9995) rarity = 7;
        else rarity = 8;
    } else {
        rarity = targetRarity as RarityId;
    }

    const type = ITEM_TYPES[Math.floor(Math.random() * ITEM_TYPES.length)];
    const prefix = ITEM_PREFIXES[rarity][Math.floor(Math.random() * ITEM_PREFIXES[rarity].length)];
    const nameStr = ITEM_NAMES[type][Math.floor(Math.random() * ITEM_NAMES[type].length)];
    const suffix = ITEM_SUFFIXES[rarity][Math.floor(Math.random() * ITEM_SUFFIXES[rarity].length)];
    
    const icons = ITEM_ICONS[type];
    const icon = icons[Math.floor(Math.random() * icons.length)];

    return {
        id: generateUUID(),
        templateId: `${rarity}-${type}-${nameStr}`,
        name: `${prefix} ${nameStr} ${suffix}`,
        type,
        rarity,
        icon,
        stats: generateItemStats(rarity, type),
        value: Math.floor(RARITIES[rarity].basePrice * (0.8 + Math.random() * 0.4))
    };
};