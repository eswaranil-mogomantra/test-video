import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';

const City3DBackground: React.FC = () => {
  const frame = useCurrentFrame();
  // 1 నిమిషం పాటు 3D కెమెరా మెల్లగా వీధిలో ముందుకు వెళ్తున్నట్లు యానిమేషన్
  const cameraZ = interpolate(frame, [0, 1800], [18, -15]);

  const buildings = [
    { x: -6, z: 10, h: 8, color: '#F87171' },
    { x: -6, z: 2, h: 12, color: '#60A5FA' },
    { x: -6, z: -6, h: 9, color: '#FBBF24' },
    { x: -6, z: -14, h: 14, color: '#34D399' },
    { x: 6, z: 10, h: 10, color: '#A78BFA' },
    { x: 6, z: 2, h: 7, color: '#F472B6' },
    { x: 6, z: -6, h: 13, color: '#38BDF8' },
    { x: 6, z: -14, h: 9, color: '#FB923C' },
  ];

  return (
    <>
      <color attach="background" args={['#BAE6FD']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} />

      <group position={[0, -2, -cameraZ]}>
        {/* 3D రోడ్ */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[10, 60]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* ఫుట్‌పాత్ (Sidewalks) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6.5, 0.1, 0]}>
          <planeGeometry args={[3, 60]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6.5, 0.1, 0]}>
          <planeGeometry args={[3, 60]} />
          <meshStandardMaterial color="#CBD5E1" />
        </mesh>

        {/* 3D బిల్డింగ్స్ */}
        {buildings.map((b, i) => (
          <mesh key={i} position={[b.x, b.h / 2, b.z]}>
            <boxGeometry args={[4, b.h, 5]} />
            <meshStandardMaterial color={b.color} />
          </mesh>
        ))}
      </group>
    </>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // 2D క్యారెక్టర్ యానిమేషన్ (నోరు కదలడం, తల ఊపడం, కళ్ళు ఆర్పడం)
  const isMouthOpen = Math.floor(frame / 6) % 2 === 0;
  const headBob = Math.sin(frame * 0.3) * 8;
  const isBlinking = frame % 90 < 4;

  // ప్రతి 5 సెకన్లకు మారే శాంపిల్ డైలాగ్స్
  const dialogues = [
    "HELLO EVERYONE! WELCOME TO STREET INTERVIEW.",
    "TODAY WE ARE TESTING 3D + 2D REACT ANIMATION!",
    "NO AI CREDITS NEEDED, 100% PURE CODE.",
    "LOOK AT THE 3D CAMERA MOVING IN THE BACKGROUND!",
  ];
  const currentText = dialogues[Math.floor(frame / 150) % dialogues.length];

  return (
    <AbsoluteFill>
      {/* లేయర్ 1: 3D సిటీ బ్యాక్‌గ్రౌండ్ */}
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 2, 8], fov: 50 }}>
        <City3DBackground />
      </ThreeCanvas>

      {/* లేయర్ 2: 2D యానిమేటెడ్ క్యారెక్టర్ */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: '50%',
          transform: `translateX(-50%) translateY(${headBob}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <svg width="450" height="650" viewBox="0 0 300 450">
          <path d="M80 260 L220 260 L240 450 L60 450 Z" fill="#1E293B" stroke="#000" strokeWidth="5" />
          <polygon points="130,260 170,260 150,340" fill="#FFFFFF" stroke="#000" strokeWidth="4" />
          <path d="M80 280 Q40 340 110 350" fill="none" stroke="#000" strokeWidth="10" strokeLinecap="round" />
          <rect x="105" y="315" width="14" height="50" rx="5" fill="#334155" stroke="#000" strokeWidth="3" />
          <circle cx="112" cy="308" r="18" fill="#475569" stroke="#000" strokeWidth="4" />
          <path d="M75 130 C60 220, 90 250, 150 250 C210 250, 240 220, 225 130 Z" fill="#0F172A" />
          <ellipse cx="150" cy="160" rx="68" ry="78" fill="#FDBA74" stroke="#000" strokeWidth="5" />
          {isBlinking ? (
            <>
              <line x1="115" y1="150" x2="140" y2="150" stroke="#000" strokeWidth="5" strokeLinecap="round" />
              <line x1="165" y1="150" x2="190" y2="150" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="128" cy="150" r="14" fill="#FFF" stroke="#000" strokeWidth="4" />
              <circle cx="131" cy="150" r="5" fill="#000" />
              <circle cx="176" cy="150" r="14" fill="#FFF" stroke="#000" strokeWidth="4" />
              <circle cx="179" cy="150" r="5" fill="#000" />
            </>
          )}
          <path d="M150 155 L158 175 L146 178" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
          {isMouthOpen ? (
            <ellipse cx="152" cy="202" rx="18" ry="12" fill="#991B1B" stroke="#000" strokeWidth="4" />
          ) : (
            <path d="M135 202 Q152 212 170 202" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
          )}
          <path d="M82 145 C85 80, 215 80, 218 145 C190 110, 130 110, 82 145 Z" fill="#0F172A" stroke="#000" strokeWidth="4" />
        </svg>
      </div>

      {/* లేయర్ 3: వైరల్ స్టైల్ క్యాప్షన్స్ */}
      <div
        style={{
          position: 'absolute',
          bottom: 800,
          width: '100%',
          textAlign: 'center',
          padding: '0 40px',
        }}
      >
        <span
          style={{
            fontFamily: 'Arial Black, sans-serif',
            fontSize: 58,
            color: '#FFFFFF',
            textShadow: '4px 4px 0px #000000, -2px -2px 0px #000000',
            fontWeight: 900,
          }}
        >
          {currentText}
        </span>
      </div>
    </AbsoluteFill>
  );
};
