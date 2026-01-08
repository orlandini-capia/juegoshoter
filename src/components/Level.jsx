import React from 'react';
import { RigidBody } from '@react-three/rapier';

function Wall({ position, size, color = "gray" }) {
    return (
        <mesh position={position}>
            <boxGeometry args={size} />
            <meshStandardMaterial color={color} />
        </mesh>
    );
}

export default function Level() {
  return (
    <RigidBody type="fixed" friction={2}>
        {/* SUELO SOLIDO (Cambiamos Plane por Box para que no lo atravieses) */}
        {/* Lo ponemos en Y = -1 para que la superficie quede en 0 */}
        <mesh position={[0, -1, 0]}>
            <boxGeometry args={[200, 2, 200]} /> 
            <meshStandardMaterial color="#3b5e2b" roughness={1} />
        </mesh>
        
        {/* --- PAREDES --- */}
        <Wall position={[25, 3, 0]} size={[1, 6, 50]} color="#444" />
        <Wall position={[-25, 3, 0]} size={[1, 6, 50]} color="#444" />
        <Wall position={[0, 3, -25]} size={[50, 6, 1]} color="#444" />
        <Wall position={[0, 3, 25]} size={[50, 6, 1]} color="#444" />

        {/* Estructuras internas */}
        <Wall position={[-10, 3, -5]} size={[1, 6, 20]} color="orange" />
        <Wall position={[10, 3, 5]} size={[1, 6, 20]} color="orange" />
        <Wall position={[0, 3, -15]} size={[20, 6, 1]} color="#666" />
        <Wall position={[0, 3, 15]} size={[20, 6, 1]} color="#666" />
        
        {/* Obstáculos */}
        <Wall position={[0, 1.5, 0]} size={[5, 3, 5]} color="#8b5a2b" />
        <Wall position={[15, 1.5, 15]} size={[3, 3, 3]} color="#8b5a2b" />
        <Wall position={[-15, 1.5, -15]} size={[3, 3, 3]} color="#8b5a2b" />
    </RigidBody>
  );
}