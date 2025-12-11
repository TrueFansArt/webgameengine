import { useState, useCallback } from 'react';
import { PlayerState, GameItem, ItemType } from '../types';
import { INITIAL_PLAYER_STATE, RARITIES } from '../constants';
import { generateItem } from '../services/GameLogic';

export const useGame = () => {
    console.log("useGame hook initialized.");
    const [player, setPlayer] = useState<PlayerState>(INITIAL_PLAYER_STATE);
    const [logs, setLogs] = useState<string[]>(['Welcome to the Realm of the Absolute.']);

    const addLog = useCallback((msg: string) => {
        setLogs(prev => [msg, ...prev].slice(0, 50));
    }, []);

    // --- Core Systems ---

    const gainExp = useCallback((amount: number) => {
        setPlayer(prev => {
            let { exp, level, expToLevel } = prev;
            exp += amount;
            if (exp >= expToLevel) {
                exp -= expToLevel;
                level += 1;
                expToLevel = Math.floor(100 * Math.pow(1.2, level - 1));
                addLog(`Level Up! You are now level ${level}`);
            }
            return { ...prev, exp, level, expToLevel };
        });
    }, [addLog]);

    const addToInventory = useCallback((item: GameItem) => {
        setPlayer(prev => {
            if (prev.inventory.length >= prev.maxInventory) {
                addLog('Inventory is full! Item lost.');
                return prev;
            }
            return { ...prev, inventory: [...prev.inventory, item] };
        });
    }, [addLog]);

    // --- Actions ---

    const adventure = useCallback((locationName: string, difficulty: number, cost: number) => {
        setPlayer(prev => {
            if (prev.gold < cost) {
                addLog(`Not enough gold to explore ${locationName}.`);
                return prev; // This check should ideally prevent the call in UI, but safety here
            }
            return { ...prev, gold: prev.gold - cost };
        });

        addLog(`Exploring ${locationName}...`);

        // Simulate async gameplay
        setTimeout(() => {
            const roll = Math.random();
            const successThreshold = 0.1 + (difficulty * 0.05);
            
            if (roll > successThreshold) {
                // Success
                const item = generateItem();
                addToInventory(item);
                
                const goldFound = Math.floor(Math.random() * 50 * difficulty) + 10;
                const expFound = 20 * difficulty;
                
                setPlayer(prev => ({ ...prev, gold: prev.gold + goldFound }));
                gainExp(expFound);
                addLog(`Found ${item.name} and ${goldFound} gold!`);
            } else {
                // Failure
                addLog(`Failed to find anything in ${locationName}.`);
                gainExp(5 * difficulty);
            }
        }, 1000);
    }, [addLog, addToInventory, gainExp]);

    const equipItem = useCallback((item: GameItem) => {
        setPlayer(prev => {
            const currentEquip = prev.equipment[item.type];
            // Remove item from inventory
            const newInventory = prev.inventory.filter(i => i.id !== item.id);
            // If there was an item equipped, put it back in inventory
            if (currentEquip) newInventory.push(currentEquip);

            return {
                ...prev,
                inventory: newInventory,
                equipment: { ...prev.equipment, [item.type]: item },
                // Note: Stats recalculation would happen here in a real scenario
            };
        });
        addLog(`Equipped ${item.name}`);
    }, [addLog]);

    const unequipItem = useCallback((type: ItemType) => {
        setPlayer(prev => {
            const item = prev.equipment[type];
            if (!item) return prev;
            if (prev.inventory.length >= prev.maxInventory) {
                addLog("Inventory full, cannot unequip.");
                return prev;
            }
            return {
                ...prev,
                equipment: { ...prev.equipment, [type]: null },
                inventory: [...prev.inventory, item]
            };
        });
    }, [addLog]);

    const sellItem = useCallback((item: GameItem) => {
        setPlayer(prev => ({
            ...prev,
            inventory: prev.inventory.filter(i => i.id !== item.id),
            gold: prev.gold + item.value
        }));
        addLog(`Sold ${item.name} for ${item.value} gold.`);
    }, [addLog]);

    const buyItem = useCallback((cost: number, type: 'mystery') => {
        setPlayer(prev => {
            if (prev.gold < cost) {
                addLog("Not enough gold!");
                return prev;
            }
            if (prev.inventory.length >= prev.maxInventory) {
                addLog("Inventory is full!");
                return prev;
            }

            let newItem: GameItem;
            if (type === 'mystery') {
                newItem = generateItem(); // Could add logic to bias towards level
            } else {
                newItem = generateItem(0);
            }

            addLog(`Bought ${newItem.name}`);
            return {
                ...prev,
                gold: prev.gold - cost,
                inventory: [...prev.inventory, newItem]
            };
        });
    }, [addLog]);

    const forgeItems = useCallback((item1: GameItem, item2: GameItem) => {
        if (item1.rarity !== item2.rarity) {
            addLog("Forge Error: Items must be same rarity.");
            return;
        }

        const rarityInfo = RARITIES[item1.rarity];
        const chance = rarityInfo.forgeChance;
        const roll = Math.random();

        setPlayer(prev => {
            // Remove materials
            const newInventory = prev.inventory.filter(i => i.id !== item1.id && i.id !== item2.id);

            if (roll < chance) {
                // Success
                const newItem = generateItem(item1.rarity + 1);
                addLog(`Forge SUCCESS! Created ${newItem.name} (${RARITIES[newItem.rarity].name})`);
                return { ...prev, inventory: [...newInventory, newItem] };
            } else {
                // Failure
                addLog(`Forge FAILED. The items shattered into essence.`);
                return { ...prev, inventory: newInventory, essence: prev.essence + (item1.rarity + 1) };
            }
        });
    }, [addLog]);

    return {
        player,
        logs,
        setPlayer, // Exposed for direct dev tool manip if needed
        actions: {
            adventure,
            equipItem,
            unequipItem,
            sellItem,
            buyItem,
            forgeItems
        }
    };
};