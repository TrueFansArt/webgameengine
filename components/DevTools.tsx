import React, { useState } from 'react';
import { RealmEngine } from '../engine/Core';
import { SceneExport } from '../types';

interface Props {
    engine: RealmEngine;
}

export const DevTools: React.FC<Props> = ({ engine }) => {
    const [logs, setLogs] = useState<string[]>(['Dev Mode Initialized']);

    const addLog = (msg: string) => setLogs(prev => [msg, ...prev].slice(0, 10));

    const handleAddCube = () => {
        engine.addObject('cube');
        addLog('Added Cube to Scene');
    };

    const handleAddSphere = () => {
        engine.addObject('sphere');
        addLog('Added Sphere to Scene');
    };

    const handleExport = () => {
        const data = engine.exportSceneData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'realm_scene_export.json';
        a.click();
        addLog('Scene Exported');
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const data = JSON.parse(ev.target?.result as string) as SceneExport;
                    engine.importSceneData(data);
                    addLog(`Imported ${data.objects.length} objects`);
                } catch (err) {
                    addLog('Error importing file');
                }
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="absolute top-20 right-4 w-80 bg-slate-800/90 border-2 border-slate-600 rounded-lg p-4 text-white shadow-xl backdrop-blur-sm z-50">
            <h2 className="text-xl font-bold font-serif text-amber-400 mb-4 border-b border-slate-600 pb-2">
                Engine Dev Tools
            </h2>

            <div className="space-y-4">
                <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-2">Scene Objects</h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={handleAddCube} className="bg-slate-700 hover:bg-slate-600 p-2 rounded border border-slate-500 text-sm transition">
                            + Add Cube
                        </button>
                        <button onClick={handleAddSphere} className="bg-slate-700 hover:bg-slate-600 p-2 rounded border border-slate-500 text-sm transition">
                            + Add Sphere
                        </button>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-2">Asset Management</h3>
                    <div className="flex flex-col gap-2">
                        <button onClick={handleExport} className="bg-amber-700 hover:bg-amber-600 p-2 rounded border border-amber-500 text-sm transition w-full">
                            Export Scene JSON
                        </button>
                        <label className="bg-blue-900 hover:bg-blue-800 p-2 rounded border border-blue-500 text-sm transition w-full text-center cursor-pointer">
                            Import Scene JSON
                            <input type="file" onChange={handleImport} accept=".json" className="hidden" />
                        </label>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-semibold text-gray-400 mb-2">Console</h3>
                    <div className="bg-slate-950 p-2 rounded h-32 overflow-y-auto text-xs font-mono text-green-400 border border-slate-700">
                        {logs.map((log, i) => (
                            <div key={i}>{`> ${log}`}</div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};