import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

export default function Weapon() {
  const ref = useRef();
  const { camera } = useThree();
  const [recoil, setRecoil] = useState(false);

  useEffect(() => {
    const handleClick = (e) => {
        if(e.defaultPrevented) return; 
        setRecoil(true);
        setTimeout(() => setRecoil(false), 100);
    };
    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, []);

  useFrame(() => {
    if (ref.current) {
      // Sincronizar posición con la cámara
      ref.current.position.copy(camera.position);
      ref.current.rotation.copy(camera.rotation);
      // Ajuste de posición (mano derecha)
      ref.current.translateX(0.4); 
      ref.current.translateY(-0.4); 
      ref.current.translateZ(recoil ? -0.4 : -0.5); 
    }
  });

  return (
    <group ref={ref}>
      {/* Cañón del arma */}
      <mesh position={[-0.1, 0, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      {/* Brazo / Mano */}
      <mesh position={[0.1, -0.05, 0.2]} rotation={[0.2, 0, 0]}>
         <boxGeometry args={[0.2, 0.2, 0.6]} />
         <meshStandardMaterial color="#e0ac69" />
      </mesh>
    </group>
  );
}