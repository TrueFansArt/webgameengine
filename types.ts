export type RarityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type ItemType = 'weapon' | 'helmet' | 'shield' | 'armor' | 'amulet' | 'ring';

export interface RarityDef {
    id: RarityId;
    name: string;
    color: string;
    twColor: string; // Tailwind class equivalent for text
    borderColor: string;
    basePrice: number;
    forgeChance: number;
}

export interface ItemStats {
    power?: number;
    defense?: number;
    magic?: number;
    luck?: number;
}

export interface GameItem {
    id: string; // Unique instance ID
    templateId: string;
    name: string;
    type: ItemType;
    rarity: RarityId;
    icon: string;
    stats: ItemStats;
    value: number;
}

export interface PlayerStats {
    power: number;
    defense: number;
    magic: number;
    luck: number;
}

export interface PlayerState {
    level: number;
    exp: number;
    expToLevel: number;
    gold: number;
    crystals: number;
    essence: number;
    stats: PlayerStats;
    equipment: Record<ItemType, GameItem | null>;
    inventory: GameItem[];
    maxInventory: number;
}

export interface EngineConfig {
    fov: number;
    bgColor: string;
}

export interface EngineObjectData {
    id: string;
    type: 'mesh' | 'light' | 'group';
    name: string;
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
    properties?: Record<string, any>; // Color, intensity, etc.
}

export interface SceneExport {
    version: string;
    objects: EngineObjectData[];
    environment: {
        ambientLight: number;
    }
}