import * as THREE from 'three';
import { EngineObjectData, SceneExport } from '../types';

/**
 * RealmEngine - A custom wrapper around Three.js to provide a robust foundation
 * for the game. It handles the render loop, resizing, and scene management.
 */
export class RealmEngine {
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer;
    private container: HTMLElement | null = null;
    private animationId: number | null = null;
    
    // Game Specific Entities
    private characterGroup: THREE.Group = new THREE.Group();
    private particleSystem: THREE.Points | null = null;

    constructor() {
        console.log("RealmEngine constructor called.");
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x1a1a2e); // Obsidian/Dark Blue base

        this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
        this.camera.position.set(0, 1, 4);
        this.camera.lookAt(0, 0.5, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        
        console.log("RealmEngine constructor: Initializing default scene...");
        this.initDefaultScene();
        console.log("RealmEngine constructor: Default scene initialized.");
    }

    private initDefaultScene() {
        // Lights
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 10, 7.5);
        dirLight.name = "SunLight";
        this.scene.add(dirLight);

        const pointLight = new THREE.PointLight(0xf59e0b, 0.5, 10);
        pointLight.position.set(-2, 3, 2);
        pointLight.name = "MagicalLamp";
        this.scene.add(pointLight);

        // Platform
        const platformGeom = new THREE.CylinderGeometry(1.5, 1.5, 0.1, 32);
        const platformMat = new THREE.MeshStandardMaterial({ 
            color: 0x2d2d4a, 
            metalness: 0.5, 
            roughness: 0.5 
        });
        const platform = new THREE.Mesh(platformGeom, platformMat);
        platform.position.y = -0.8;
        platform.name = "Platform";
        this.scene.add(platform);

        // Add Character Placeholder
        this.scene.add(this.characterGroup);
        this.buildCharacter();

        // Particles
        this.createParticles();
    }

    private buildCharacter() {
        // Simple geometry character for prototype
        const bodyGeom = new THREE.CylinderGeometry(0.3, 0.4, 1, 8);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x4a4a6a });
        const body = new THREE.Mesh(bodyGeom, bodyMat);
        this.characterGroup.add(body);

        const headGeom = new THREE.SphereGeometry(0.25, 16, 16);
        const headMat = new THREE.MeshStandardMaterial({ color: 0xdeb887 });
        const head = new THREE.Mesh(headGeom, headMat);
        head.position.y = 0.75;
        this.characterGroup.add(head);
        
        this.characterGroup.position.y = 0.2;
    }

    private createParticles() {
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 4;
            positions[i + 1] = Math.random() * 3 - 0.5;
            positions[i + 2] = (Math.random() - 0.5) * 4;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            color: 0xf59e0b,
            size: 0.05,
            transparent: true,
            opacity: 0.6
        });
        
        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
    }

    public mount(container: HTMLElement) {
        console.log("RealmEngine: Mounting to container...", container);
        this.container = container;
        const { width, height } = container.getBoundingClientRect();
        this.renderer.setSize(width, height);
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        container.appendChild(this.renderer.domElement);
        console.log("RealmEngine: Renderer DOM element appended to container.");
        this.start();
    }

    public unmount() {
        this.stop();
        if (this.container && this.renderer.domElement) {
            this.container.removeChild(this.renderer.domElement);
        }
    }

    public resize() {
        if (!this.container) return;
        const { width, height } = this.container.getBoundingClientRect();
        this.renderer.setSize(width, height);
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
    }

    private animate = () => {
        this.animationId = requestAnimationFrame(this.animate);
        
        // Game Logic in Loop
        if (this.characterGroup) {
            this.characterGroup.rotation.y += 0.005;
        }

        if (this.particleSystem) {
            const positions = this.particleSystem.geometry.attributes.position.array as Float32Array;
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] += 0.01;
                if (positions[i] > 3) positions[i] = -0.5;
            }
            this.particleSystem.geometry.attributes.position.needsUpdate = true;
        }

        this.renderer.render(this.scene, this.camera);
    };

    public start() {
        if (!this.animationId) {
            this.animate();
        }
    }

    public stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    // --- Dev Mode Features ---

    public addObject(type: 'cube' | 'sphere') {
        const material = new THREE.MeshStandardMaterial({ color: Math.random() * 0xffffff });
        let geometry;
        if(type === 'cube') geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
        else geometry = new THREE.SphereGeometry(0.3, 16, 16);

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set((Math.random() - 0.5) * 2, Math.random() * 2, (Math.random() - 0.5) * 2);
        mesh.name = `DevObject_${type}_${Math.floor(Math.random() * 1000)}`;
        
        // Metadata for export/identifying
        mesh.userData.isDevObject = true;
        mesh.userData.geometryType = type;

        this.scene.add(mesh);
    }

    public exportSceneData(): SceneExport {
        const objects: EngineObjectData[] = [];
        this.scene.traverse((child) => {
            // Only export objects created by the user (DevObjects)
            if (child instanceof THREE.Mesh && child.userData.isDevObject) {
                const mesh = child as THREE.Mesh;
                const material = mesh.material as THREE.MeshStandardMaterial;

                objects.push({
                    id: child.uuid,
                    type: 'mesh',
                    name: child.name,
                    position: [child.position.x, child.position.y, child.position.z],
                    rotation: [child.rotation.x, child.rotation.y, child.rotation.z],
                    scale: [child.scale.x, child.scale.y, child.scale.z],
                    properties: {
                        geometryType: child.userData.geometryType,
                        color: material.color.getHex()
                    }
                });
            }
        });

        return {
            version: '1.0.0',
            objects,
            environment: {
                ambientLight: 0.6
            }
        };
    }

    public importSceneData(data: SceneExport) {
        console.log("Importing Scene Data...", data);
        
        // 1. Clear existing DevObjects
        const toRemove: THREE.Object3D[] = [];
        this.scene.traverse((child) => {
            if (child.userData.isDevObject) {
                toRemove.push(child);
            }
        });
        toRemove.forEach(child => this.scene.remove(child));

        // 2. Rebuild Scene from Data
        data.objects.forEach(obj => {
            if (obj.type === 'mesh' && obj.properties) {
                const color = obj.properties.color || 0xffffff;
                const geometryType = obj.properties.geometryType;

                let geometry;
                if (geometryType === 'cube') geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
                else if (geometryType === 'sphere') geometry = new THREE.SphereGeometry(0.3, 16, 16);
                else geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5); // Fallback

                const material = new THREE.MeshStandardMaterial({ color });
                const mesh = new THREE.Mesh(geometry, material);
                
                mesh.name = obj.name;
                mesh.position.set(obj.position[0], obj.position[1], obj.position[2]);
                mesh.rotation.set(obj.rotation[0], obj.rotation[1], obj.rotation[2]);
                mesh.scale.set(obj.scale[0], obj.scale[1], obj.scale[2]);

                // Restore metadata
                mesh.userData.isDevObject = true;
                mesh.userData.geometryType = geometryType;

                this.scene.add(mesh);
            }
        });
    }
}