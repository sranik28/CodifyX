'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { Group } from 'three';
import {
    SiReact,
    SiNextdotjs,
    SiPython,
    SiGithub,
    SiExpress,
    SiNodedotjs,
    SiPrisma,
    SiMysql,
    SiMongodb
} from 'react-icons/si';

const icons = [
    { component: SiReact, color: 'text-[#61DAFB]' }, // React Blue
    { component: SiNextdotjs, color: 'text-white' }, // NextJS White (for dark mode)
    { component: SiPython, color: 'text-[#3776AB]' }, // Python Blue
    { component: SiGithub, color: 'text-white' }, // GitHub White
    { component: SiExpress, color: 'text-white' }, // Express White
    { component: SiNodedotjs, color: 'text-[#339933]' }, // Node Green
    { component: SiPrisma, color: 'text-white' }, // Prisma White
    { component: SiMysql, color: 'text-[#4479A1]' }, // MySQL Blue
    { component: SiMongodb, color: 'text-[#47A248]' } // MongoDB Green
];

function FloatingIcon({
    IconComponent,
    color,
    position,
    delay
}: {
    IconComponent: any,
    color: string,
    position: [number, number, number],
    delay: number
}) {
    const ref = useRef<Group>(null);

    // Randomize speed slightly for organic feel
    const speed = useMemo(() => 0.5 + Math.random() * 0.5, []);

    useFrame((state) => {
        if (ref.current) {
            // Sine wave animation based on time + delay
            const t = state.clock.getElapsedTime();
            ref.current.position.y = position[1] + Math.sin(t * speed + delay) * 0.5;
        }
    });

    return (
        <group ref={ref} position={position}>
            <Html center transform>
                <div className="w-20 h-20 bg-white/5 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] flex items-center justify-center border border-white/10 hover:scale-110 hover:bg-white/10 hover:border-brand-primary/50 transition-all duration-300 group">
                    <IconComponent className={`w-10 h-10 ${color} drop-shadow-lg group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all`} />
                </div>
            </Html>
        </group>
    );
}

export default function TechIcons({ count = 10, width = 30 }: { count?: number, width?: number }) {
    // Generate positions along the width
    const items = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => {
            const IconData = icons[i % icons.length];
            // Distribute along X axis, random Y offset, random Z depth mostly flat
            const x = (i / (count - 1)) * width - width / 2;
            const y = (Math.random() - 0.5) * 2;
            const delay = Math.random() * Math.PI * 2;

            return {
                ...IconData,
                position: [x, y, 0] as [number, number, number],
                delay
            };
        });
    }, [count, width]);

    return (
        <group>
            {items.map((item, i) => (
                <FloatingIcon
                    key={i}
                    IconComponent={item.component}
                    color={item.color}
                    position={item.position}
                    delay={item.delay}
                />
            ))}
        </group>
    );
}
