import React, { useRef, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PointerLockControls, KeyboardControls, Sky } from '@react-three/drei'; // QUITÉ 'Stats' DE AQUÍ
import { Physics } from '@react-three/rapier';

import Player from './components/Player';
import Enemy from './components/Enemy';
import Weapon from './components/Weapon';
import Level from './components/Level';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
  { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
  { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
  { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
  { name: 'jump', keys: ['Space'] },
];

export default function App() {
  const [gameStarted, setGameStarted] = useState(false); 
  const [gameOver, setGameOver] = useState(false);
  const [healthUI, setHealthUI] = useState(100);
  const [hitEffect, setHitEffect] = useState(false);
  
  const playerRigidBodyRef = useRef(null);
  const lastHitTime = useRef(0);

  const takeDamage = () => {
    const now = Date.now();
    if (now - lastHitTime.current < 1000) return;
    
    lastHitTime.current = now;
    setHitEffect(true);
    setTimeout(() => setHitEffect(false), 200);

    setHealthUI(prev => {
        const newHealth = prev - 20;
        if (newHealth <= 0) setGameOver(true);
        return newHealth;
    });
  };

  const handleFall = () => {
      setHealthUI(0);
      setGameOver(true);
  };

  const restart = () => {
    window.location.reload();
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'black', cursor: 'none' }} onClick={() => setGameStarted(true)}>
      <KeyboardControls map={keyboardMap}>
        <Canvas dpr={[1, 1.5]} gl={{ antialias: false }} camera={{ fov: 60 }}>
          {/* AQUÍ QUITAMOS EL COMPONENTE <Stats /> QUE CAUSABA EL ERROR */}
          
          <Sky sunPosition={[100, 50, 100]} />
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} />

          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]}>
                
                <Level />

                {gameStarted && !gameOver && (
                  <>
                    <Player 
                        setRef={(ref) => (playerRigidBodyRef.current = ref)} 
                        onFall={handleFall} 
                    />
                    
                    <Weapon />

                    {/* ENEMIGOS ESTÁTICOS */}
                    <Enemy position={[0, 2, -20]} playerRef={playerRigidBodyRef} onHitPlayer={takeDamage} />
                    <Enemy position={[20, 2, 0]} playerRef={playerRigidBodyRef} onHitPlayer={takeDamage} />
                    <Enemy position={[-20, 2, 0]} playerRef={playerRigidBodyRef} onHitPlayer={takeDamage} />
                    <Enemy position={[-15, 2, -15]} playerRef={playerRigidBodyRef} onHitPlayer={takeDamage} />
                    <Enemy position={[15, 2, -15]} playerRef={playerRigidBodyRef} onHitPlayer={takeDamage} />
                  </>
                )}

            </Physics>
          </Suspense>
          <PointerLockControls />
        </Canvas>
      </KeyboardControls>

      {/* Mira */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
           <div style={{ position: 'absolute', width: '2px', height: '10px', background: '#0f0', top: '-14px', left: '-1px', boxShadow: '0 0 2px black' }}></div>
           <div style={{ position: 'absolute', width: '2px', height: '10px', background: '#0f0', top: '4px', left: '-1px', boxShadow: '0 0 2px black' }}></div>
           <div style={{ position: 'absolute', width: '10px', height: '2px', background: '#0f0', left: '-14px', top: '-1px', boxShadow: '0 0 2px black' }}></div>
           <div style={{ position: 'absolute', width: '10px', height: '2px', background: '#0f0', left: '4px', top: '-1px', boxShadow: '0 0 2px black' }}></div>
           <div style={{ position: 'absolute', width: '2px', height: '2px', background: 'red', left: '-1px', top: '-1px' }}></div>
      </div>
      
      {hitEffect && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(255,0,0,0.4)', pointerEvents: 'none' }}></div>}

      <div style={{ position: 'absolute', bottom: 20, left: 20, color: 'white', fontSize: '40px', fontFamily: 'Impact, sans-serif', fontWeight: 'bold', textShadow: '2px 2px 0px black' }}>
        SALUD: <span style={{ color: healthUI > 50 ? '#0f0' : 'red' }}>{healthUI}%</span>
      </div>

      {!gameStarted && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', zIndex: 20 }}>
          <h1 style={{ fontSize: '60px', margin: 0 }}>CLICK PARA JUGAR</h1>
          <p style={{ fontSize: '20px' }}>Usa W,A,S,D para moverte y CLICK para disparar</p>
        </div>
      )}

      {gameOver && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(50,0,0,0.9)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', zIndex: 10 }}>
          <h1 style={{fontSize: '80px', margin: 0, color: 'red', textShadow: '4px 4px 0px black'}}>MUERTO</h1>
          <button onClick={restart} style={{ padding: '15px 40px', fontSize: 24, cursor: 'pointer', marginTop: 20, fontWeight: 'bold', border: '2px solid white', background: 'black', color: 'white' }}>REINTENTAR</button>
        </div>
      )}
    </div>
  );
}