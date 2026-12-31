import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { ThreeCanvas } from '@remotion/three';

const CinematicStreet3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 4 సీన్లకు 4 వేర్వేరు 3D కెమెరా యాంగిల్స్ (ప్రతి 15 సెకన్లకు మారుతుంది)
  const sceneIndex = Math.floor(frame / 450);
  
  let camX = 0;
  let camY = 2.5;
  let camZ = interpolate(frame, [0, 450], [16, 6], { extrapolateRight: 'clamp' });
  let rotY = 0;

  if (sceneIndex === 1) {
    // సీన్ 2: సైడ్ యాంగిల్ ప్యాన్
    camX = interpolate(frame, [450, 900], [-3, 3]);
    camY = 3.2;
    camZ = 8;
    rotY = interpolate(frame, [450, 900], [-0.25, 0.25]);
  } else if (sceneIndex === 2) {
    // సీన్ 3: డ్రమాటిక్ లో-యాంగిల్ జూమ్
    camX = 1.5;
    camY = 1.5;
    camZ = interpolate(frame, [900, 1350], [10, 4]);
    rotY = 0.15;
  } else if (sceneIndex >= 3) {
    // సీన్ 4: ఫైనల్ వైడ్ షాట్ జూమ్ అవుట్
    camX = 0;
    camY = interpolate(frame, [1350, 1800], [2.5, 5.5]);
    camZ = interpolate(frame, [1350, 1800], [6, 18]);
    rotY = 0;
  }

  const buildings = [
    { x: -6.5, z: 8, h: 10, w: 4.5, color: '#1E293B', winColor: '#FDE047' },
    { x: -6.5, z: 0, h: 14, w: 4.5, color: '#0F172A', winColor: '#38BDF8' },
    { x: -6.5, z: -8, h: 11, w: 4.5, color: '#1E1B4B', winColor: '#FDBA74' },
    { x: -6.5, z: -16, h: 16, w: 4.5, color: '#0F172A', winColor: '#FDE047' },
    { x: 6.5, z: 8, h: 12, w: 4.5, color: '#0F172A', winColor: '#FDBA74' },
    { x: 6.5, z: 0, h: 9, w: 4.5, color: '#1E293B', winColor: '#FDE047' },
    { x: 6.5, z: -8, h: 15, w: 4.5, color: '#1E1B4B', winColor: '#38BDF8' },
    { x: 6.5, z: -16, h: 11, w: 4.5, color: '#0F172A', winColor: '#FDE047' },
  ];

  const lamps = [-10, -2, 6];

  return (
    <>
      {/* సాయంత్రం పూట (Sunset / Twilight) ఆకాశం & ఫాగ్ */}
      <color attach="background" args={['#1E1B4B']} />
      <fog attach="fog" args={['#1E1B4B', 12, 38]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[8, 15, 10]} intensity={1.5} color="#F97316" />
      <pointLight position={[0, 5, 5]} intensity={1.2} color="#38BDF8" />

      <group position={[-camX, -camY, -camZ]} rotation={[0, rotY, 0]}>
        {/* 3D తారు రోడ్డు */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
          <planeGeometry args={[9, 50]} />
          <meshStandardMaterial color="#090D16" roughness={0.4} />
        </mesh>

        {/* రోడ్డు మధ్యలో తెల్లటి గీతలు */}
        {[-16, -10, -4, 2, 8, 14].map((zPos, idx) => (
          <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, zPos]}>
            <planeGeometry args={[0.25, 2.5]} />
            <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.4} />
          </mesh>
        ))}

        {/* ఫుట్‌పాత్ */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6.5, 0.15, -4]}>
          <planeGeometry args={[4, 50]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6.5, 0.15, -4]}>
          <planeGeometry args={[4, 50]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* వెలిగే కిటికీలతో 3D బిల్డింగ్స్ */}
        {buildings.map((b, i) => (
          <group key={i} position={[b.x, b.h / 2, b.z]}>
            <mesh>
              <boxGeometry args={[b.w, b.h, 5]} />
              <meshStandardMaterial color={b.color} />
            </mesh>
            {/* కిటికీ లైట్లు */}
            <mesh position={[b.x < 0 ? b.w / 2 + 0.02 : -b.w / 2 - 0.02, 1, 0]}>
              <planeGeometry args={[3, b.h - 3]} />
              <meshStandardMaterial color={b.winColor} emissive={b.winColor} emissiveIntensity={0.7} />
            </mesh>
          </group>
        ))}

        {/* 3D స్ట్రీట్ లైట్లు */}
        {lamps.map((z, i) => (
          <group key={i} position={[-4.6, 0, z]}>
            <mesh position={[0, 2.5, 0]}>
              <cylinderGeometry args={[0.08, 0.12, 5]} />
              <meshStandardMaterial color="#64748B" />
            </mesh>
            <mesh position={[0.4, 5, 0]}>
              <sphereGeometry args={[0.25]} />
              <meshStandardMaterial color="#FEF08A" emissive="#FEF08A" emissiveIntensity={2} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // 2D క్యారెక్టర్ సహజమైన కదలికలు
  const isTalking = frame % 120 < 95; // మధ్యలో చిన్న పాజ్ తీసుకుంటూ మాట్లాడటం
  const isMouthOpen = isTalking && Math.floor(frame / 5) % 2 === 0;
  const headBob = isTalking ? Math.sin(frame * 0.35) * 6 : Math.sin(frame * 0.08) * 2;
  const micTilt = isTalking ? Math.sin(frame * 0.25) * 8 : 0;
  const isBlinking = frame % 85 < 4;

  // 1 నిమిషం (60 సెకన్లు) స్క్రిప్ట్ - ప్రతి 5 సెకన్లకు కొత్త డైలాగ్
  const script = [
    { text: "WELCOME TO THE FUTURE OF ANIMATION!", highlight: "FUTURE" },
    { text: "THIS ENTIRE 3D CITY IS BUILT WITH REACT.", highlight: "3D CITY" },
    { text: "NO EXPENSIVE AI CREDITS OR LIMITS.", highlight: "NO EXPENSIVE" },
    { text: "LOOK HOW THE 3D CAMERA MOVES SMOOTHLY!", highlight: "3D CAMERA" },
    { text: "WE CAN ADD REAL VOICE & TELUGU STORIES.", highlight: "TELUGU STORIES" },
    { text: "IMAGINE MYSTERY & HISTORY VIDEOS LIKE THIS.", highlight: "MYSTERY" },
    { text: "2D CHARACTERS + 3D WORLDS = VIRAL CONTENT.", highlight: "VIRAL CONTENT" },
    { text: "CUSTOMIZE EVERY LIGHT, ANGLE & EXPRESSION.", highlight: "CUSTOMIZE" },
    { text: "RENDERED 100% FREE ON GITHUB CLOUD.", highlight: "100% FREE" },
    { text: "ZERO LOAD ON YOUR 4GB RAM LAPTOP!", highlight: "ZERO LOAD" },
    { text: "READY TO CREATE YOUR FIRST EPISODE?", highlight: "FIRST EPISODE?" },
    { text: "LET'S BUILD SOMETHING AMAZING TOGETHER!", highlight: "AMAZING" },
  ];

  const lineIndex = Math.min(Math.floor(frame / 150), script.length - 1);
  const currentLine = script[lineIndex];
  const lineStartFrame = lineIndex * 150;

  // క్యాప్షన్ పాప్-అప్ యానిమేషన్
  const popScale = spring({
    frame: frame - lineStartFrame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill>
      {/* లేయర్ 1: 3D సినిమాటిక్ నైట్ సిటీ */}
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 2, 8], fov: 50 }}>
        <CinematicStreet3D />
      </ThreeCanvas>

      {/* లేయర్ 2: అప్‌గ్రేడెడ్ 2D క్యారెక్టర్ */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: '50%',
          transform: `translateX(-50%) translateY(${headBob}px)`,
        }}
      >
        <svg width="520" height="720" viewBox="0 0 320 460">
          <defs>
            <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="100%" stopColor="#FDBA74" />
            </linearGradient>
          </defs>

          {/* నీడ (Drop Shadow) */}
          <ellipse cx="160" cy="445" rx="95" ry="12" fill="rgba(0,0,0,0.5)" />

          {/* శరీరం & బ్లేజర్ */}
          <path d="M85 265 L235 265 L255 445 L65 445 Z" fill="url(#suitGrad)" stroke="#000" strokeWidth="5" />
          <polygon points="135,265 185,265 160,355" fill="#F8FAFC" stroke="#000" strokeWidth="4" />
          <polygon points="155,280 165,280 168,345 160,355 152,345" fill="#EF4444" stroke="#000" strokeWidth="3" />

          {/* కుడి చేయి */}
          <path d="M235 280 Q270 350 245 420" fill="none" stroke="#000" strokeWidth="12" strokeLinecap="round" />

          {/* జుట్టు వెనుక భాగం */}
          <path d="M80 130 C60 230, 95 260, 160 260 C225 260, 260 230, 240 130 Z" fill="#090D16" />

          {/* మెడ & ముఖం */}
          <rect x="145" y="225" width="30" height="45" fill="#FDBA74" stroke="#000" strokeWidth="4" />
          <ellipse cx="160" cy="160" rx="70" ry="80" fill="url(#skinGrad)" stroke="#000" strokeWidth="5" />

          {/* కనుబొమ్మలు (Eyebrows) */}
          <path d="M115 128 Q132 120 146 128" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
          <path d="M174 128 Q188 120 205 128" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />

          {/* కళ్ళు */}
          {isBlinking ? (
            <>
              <line x1="120" y1="148" x2="146" y2="148" stroke="#000" strokeWidth="5" strokeLinecap="round" />
              <line x1="174" y1="148" x2="200" y2="148" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="133" cy="148" r="15" fill="#FFF" stroke="#000" strokeWidth="4" />
              <circle cx="136" cy="148" r="6" fill="#000" />
              <circle cx="138" cy="146" r="2" fill="#FFF" />
              <circle cx="187" cy="148" r="15" fill="#FFF" stroke="#000" strokeWidth="4" />
              <circle cx="190" cy="148" r="6" fill="#000" />
              <circle cx="192" cy="146" r="2" fill="#FFF" />
            </>
          )}

          {/* ముక్కు */}
          <path d="M160 152 L169 174 L156 178" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />

          {/* నోరు */}
          {isMouthOpen ? (
            <g>
              <ellipse cx="160" cy="204" rx="20" ry="14" fill="#7F1D1D" stroke="#000" strokeWidth="4" />
              <path d="M148 210 Q160 202 172 210" fill="#FCA5A5" />
            </g>
          ) : (
            <path d="M140 204 Q160 215 180 204" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
          )}

          {/* ముందు జుట్టు */}
          <path d="M88 142 C92 75, 228 75, 232 142 C200 105, 130 105, 88 142 Z" fill="#090D16" stroke="#000" strokeWidth="4" />

          {/* కదిలే ఎడమ చేయి & మైక్ (Animated Arm & Mic) */}
          <g transform={`rotate(${micTilt}, 85, 280)`}>
            <path d="M85 280 Q40 345 118 355" fill="none" stroke="#000" strokeWidth="12" strokeLinecap="round" />
            <rect x="112" y="315" width="16" height="55" rx="6" fill="#334155" stroke="#000" strokeWidth="4" />
            <circle cx="120" cy="306" r="20" fill="#94A3B8" stroke="#000" strokeWidth="4" />
            <line x1="102" y1="306" x2="138" y2="306" stroke="#000" strokeWidth="3" />
          </g>
        </svg>
      </div>

      {/* లేయర్ 3: వైరల్ పాప్-అప్ క్యాప్షన్స్ */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          width: '100%',
          textAlign: 'center',
          padding: '0 50px',
          transform: `scale(${popScale})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            padding: '22px 36px',
            borderRadius: 24,
            border: '3px solid #FACC15',
            boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          }}
        >
          <span
            style={{
              fontFamily: 'Arial Black, sans-serif',
              fontSize: 54,
              color: '#FFFFFF',
              lineHeight: 1.25,
              fontWeight: 900,
              letterSpacing: 1,
            }}
          >
            {currentLine.text.split(currentLine.highlight).map((part, idx, arr) => (
              <React.Fragment key={idx}>
                {part}
                {idx < arr.length - 1 && (
                  <span style={{ color: '#FACC15' }}>{currentLine.highlight}</span>
                )}
              </React.Fragment>
            ))}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
