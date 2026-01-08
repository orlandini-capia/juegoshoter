import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';

export default function Enemy({ position, playerRef, onHitPlayer }) {
  const body = useRef();
  const [health, setHealth] = useState(3);

  useFrame(() => {
    if (health <= 0 || !body.current || !playerRef.current) return;
    
    // 1. Obtener posiciones
    const enemyPos = body.current.translation();
    const playerPos = playerRef.current.translation();
    
    // 2. NO MOVERSE (ESTÁTICO)
    // Solo aplicamos gravedad (y: -5) para que no floten, pero x y z son 0.
    body.current.setLinvel({ x: 0, y: -5, z: 0 });
    
    // 3. ROTAR (Para mirar siempre al jugador)
    const angle = Math.atan2(playerPos.x - enemyPos.x, playerPos.z - enemyPos.z);
    body.current.setRotation({ x: 0, y: angle, z: 0, w: 1 }, true); 
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setHealth(h => h - 1);
  };

  if (health <= 0) return null;

  // Colores Neón para visibilidad
  const shirtColor = health === 3 ? '#00ffff' : health === 2 ? '#ff00ff' : '#ff0000';

  return (
    <RigidBody 
      ref={body} 
      position={position} 
      type="dynamic" 
      colliders="cuboid" 
      lockRotations 
      // Masa alta para que no salgan volando si los chocas
      mass={10}
      onCollisionEnter={({ other }) => { if (other.rigidBodyObject) onHitPlayer(); }}
    >
      <group onClick={handleClick}>
        {/* Cuerpo Humanoide Brillante */}
        <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.8, 1.0, 0.5]} />
            <meshStandardMaterial color={shirtColor} emissive={shirtColor} emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
            <boxGeometry args={[0.4, 0.4, 0.4]} />
            <meshStandardMaterial color="#e0ac69" />
        </mesh>
        <mesh position={[-0.6, 0.1, 0]}>
            <boxGeometry args={[0.25, 0.8, 0.25]} />
            <meshStandardMaterial color={shirtColor} />
        </mesh>
        <mesh position={[0.6, 0.1, 0]}>
            <boxGeometry args={[0.25, 0.8, 0.25]} />
            <meshStandardMaterial color={shirtColor} />
        </mesh>
      </group>
    </RigidBody>
  );
}