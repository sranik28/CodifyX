'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import * as THREE from 'three';

export default function NeuralNetwork(props: any) {
    const ref = useRef<THREE.Points>(null!);

    // Generate random points in a sphere
    const sphere = useMemo(() => {
        // Generate 5000 points in a sphere of radius 1.5
        const positions = random.inSphere(new Float32Array(5000), { radius: 1.5 }) as Float32Array;
        // Validate values to avoid NaNs
        for (let i = 0; i < positions.length; i++) {
            if (isNaN(positions[i])) positions[i] = 0;
        }
        return positions;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]} {...props}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                    <PointMaterial
                        transparent
                        color="#3b82f6" // Brand primary
                        size={0.005}
                        sizeAttenuation={true}
                        depthWrite={false}
                        blending={THREE.AdditiveBlending}
                    />
                </Points>
            </Float>
        </group>
    );
}
