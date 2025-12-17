'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralNetwork({ count = 100, radius = 2 }) {
    const pointsRef = useRef<THREE.Points>(null!);
    const linesRef = useRef<THREE.LineSegments>(null!);
    const groupRef = useRef<THREE.Group>(null!);

    const { points, lines, colors } = useMemo(() => {
        const p = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const linePositions: number[] = [];

        const color1 = new THREE.Color('#3b82f6'); // Brand Primary
        const color2 = new THREE.Color('#8b5cf6'); // Brand Secondary

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * radius * 2;
            const y = (Math.random() - 0.5) * radius * 2;
            const z = (Math.random() - 0.5) * radius * 2;

            // Push to points array
            p[i * 3] = x;
            p[i * 3 + 1] = y;
            p[i * 3 + 2] = z;

            // Colors
            const mixedColor = i % 2 === 0 ? color1 : color2;
            colors[i * 3] = mixedColor.r;
            colors[i * 3 + 1] = mixedColor.g;
            colors[i * 3 + 2] = mixedColor.b;
        }

        // Generate connections
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const x1 = p[i * 3];
                const y1 = p[i * 3 + 1];
                const z1 = p[i * 3 + 2];

                const x2 = p[j * 3];
                const y2 = p[j * 3 + 1];
                const z2 = p[j * 3 + 2];

                const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);

                if (dist < 0.5) { // Connection threshold
                    linePositions.push(x1, y1, z1, x2, y2, z2);
                }
            }
        }

        const lineGeo = new Float32Array(linePositions);
        return { points: p, lines: lineGeo, colors };
    }, [count, radius]);


    useFrame((state, delta) => {
        if (groupRef.current) {
            // Slow rotation
            groupRef.current.rotation.y += delta * 0.05;
            groupRef.current.rotation.x += delta * 0.02;
        }

        // Mouse Interaction (Parallax)
        const { x, y } = state.mouse;
        if (groupRef.current) {
            groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x * 0.5, 0.1);
            groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, y * 0.5, 0.1);
        }
    });

    return (
        <group ref={groupRef}>
            <points ref={pointsRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[points, 3]}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        args={[colors, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.03}
                    vertexColors
                    transparent
                    opacity={0.8}
                    sizeAttenuation
                />
            </points>

            <lineSegments ref={linesRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[lines, 3]}
                    />
                </bufferGeometry>
                <lineBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.15}
                />
            </lineSegments>
        </group>
    );
}
