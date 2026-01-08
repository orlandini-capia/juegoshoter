import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';

export default function Player({ setRef, onFall }) {
    const body = useRef();
    const [subscribeKeys, getKeys] = useKeyboardControls();
    
    useEffect(() => { 
        if(body.current && setRef) setRef(body.current); 
    }, [body.current, setRef]);

    useFrame((state) => {
        if (!body.current) return;
        
        const translation = body.current.translation();
        const { forward, backward, left, right, jump } = getKeys();
        
        state.camera.position.set(translation.x, translation.y + 1.8, translation.z);
        
        const frontVector = new THREE.Vector3(0, 0, Number(backward) - Number(forward));
        const sideVector = new THREE.Vector3(Number(left) - Number(right), 0, 0);
        const direction = new THREE.Vector3();
        
        direction.subVectors(frontVector, sideVector).normalize().multiplyScalar(15).applyEuler(state.camera.rotation);
        
        const velocity = body.current.linvel();
        body.current.setLinvel({ x: direction.x, y: velocity.y, z: direction.z });

        if (jump && Math.abs(velocity.y) < 0.2) {
            body.current.applyImpulse({ x: 0, y: 8, z: 0 });
        }
        
        if (translation.y < -20) onFall(); 
    });

    return (
        <RigidBody 
            ref={body} 
            colliders={false} 
            mass={1} 
            type="dynamic" 
            position={[0, 5, 20]} // POSICIÓN SEGURA (LEJOS DE CAJAS)
            lockRotations 
            friction={0} 
            canSleep={false} // IMPORTANTE: ESTO EVITA QUE TE QUEDES PEGADO AL PARAR
        >
            <CapsuleCollider args={[0.75, 0.5]} /> 
        </RigidBody>
    );
}