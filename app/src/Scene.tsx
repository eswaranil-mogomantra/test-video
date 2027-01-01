import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

// 2D స్కెలిటన్ (కీళ్ళు/Joints) క్యారెక్టర్ కాంపోనెంట్
const Smooth2DSkeletonCharacter: React.FC<{
  x: number;
  y: number;
  isWalking: boolean;
  isTalking: boolean;
  shirtColor: string;
  pantsColor: string;
  flip?: boolean;
}> = ({ x, y, isWalking, isTalking, shirtColor, pantsColor, flip = false }) => {
  const frame = useCurrentFrame();

  // నడిచేటప్పుడు స్మూత్ వేవ్ (Walk Cycle)
  const walkSpeed = 0.22;
  const walkPhase = frame * walkSpeed;

  // 1. తుంటి & మోకాలు (Hip & Knee Joints) కదలికలు
  const leftHipAngle = isWalking ? Math.sin(walkPhase) * 32 : 0;
  const leftKneeAngle = isWalking ? Math.max(0, Math.sin(walkPhase - 0.8) * 45) : 0;

  const rightHipAngle = isWalking ? Math.sin(walkPhase + Math.PI) * 32 : 0;
  const rightKneeAngle = isWalking ? Math.max(0, Math.sin(walkPhase + Math.PI - 0.8) * 45) : 0;

  // 2. భుజం & మోచేయి (Shoulder & Elbow Joints) కదలికలు
  const leftShoulderAngle = isWalking
    ? Math.sin(walkPhase + Math.PI) * 28
    : isTalking
    ? -25 + Math.sin(frame * 0.25) * 18 // మాట్లాడేటప్పుడు చేయి ఊపడం
    : 8;
  const leftElbowAngle = isWalking
    ? -20
    : isTalking
    ? -45 + Math.cos(frame * 0.25) * 20
    : -10;

  const rightShoulderAngle = isWalking
    ? Math.sin(walkPhase) * 28
    : isTalking
    ? -15 + Math.cos(frame * 0.2) * 12
    : -8;
  const rightElbowAngle = isWalking ? -20 : -25;

  // 3. నడిచేటప్పుడు శరీరం పైకి కిందికి ఊగడం (Body Bounce)
  const bodyBounce = isWalking ? Math.abs(Math.sin(walkPhase)) * -14 : Math.sin(frame * 0.08) * 3;
  const headTilt = isTalking ? Math.sin(frame * 0.2) * 5 : isWalking ? Math.sin(walkPhase) * 3 : 0;

  // 4. పెదాలు & కళ్ళు (Lip-sync & Blinking)
  const isMouthOpen = isTalking && Math.floor(frame / 5) % 2 === 0;
  const isBlinking = frame % 95 < 4;

  return (
    <g transform={`translate(${x}, ${y + bodyBounce}) scale(${flip ? -1 : 1}, 1)`}>
      {/* నేలపై నీడ */}
      <ellipse cx="0" cy={195 - bodyBounce} rx="55" ry="10" fill="rgba(0,0,0,0.25)" />

      {/* వెనుక చేయి (Back Arm - Shoulder -> Elbow) */}
      <g transform={`translate(0, 20) rotate(${rightShoulderAngle})`}>
        <rect x="-9" y="0" width="18" height="55" rx="9" fill={shirtColor} stroke="#1E293B" strokeWidth="3.5" />
        {/* మోచేయి కీలు (Elbow Joint) */}
        <g transform={`translate(0, 50) rotate(${rightElbowAngle})`}>
          <rect x="-8" y="0" width="16" height="52" rx="8" fill="#FDBA74" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="0" cy="54" r="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
        </g>
      </g>

      {/* వెనుక కాలు (Back Leg - Hip -> Knee) */}
      <g transform={`translate(-8, 95) rotate(${rightHipAngle})`}>
        <rect x="-12" y="0" width="24" height="52" rx="10" fill={pantsColor} stroke="#1E293B" strokeWidth="3.5" />
        {/* మోకాలు కీలు (Knee Joint) */}
        <g transform={`translate(0, 48) rotate(${rightKneeAngle})`}>
          <rect x="-10" y="0" width="20" height="50" rx="9" fill={pantsColor} stroke="#1E293B" strokeWidth="3.5" />
          {/* షూ */}
          <path d="M-10 46 L22 46 Q28 46 28 56 L-12 56 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="3" />
        </g>
      </g>

      {/* ముందు కాలు (Front Leg - Hip -> Knee) */}
      <g transform={`translate(8, 95) rotate(${leftHipAngle})`}>
        <rect x="-12" y="0" width="24" height="52" rx="10" fill={pantsColor} stroke="#1E293B" strokeWidth="3.5" />
        {/* మోకాలు కీలు (Knee Joint) */}
        <g transform={`translate(0, 48) rotate(${leftKneeAngle})`}>
          <rect x="-10" y="0" width="20" height="50" rx="9" fill={pantsColor} stroke="#1E293B" strokeWidth="3.5" />
          {/* షూ */}
          <path d="M-10 46 L22 46 Q28 46 28 56 L-12 56 Z" fill="#1E293B" stroke="#000" strokeWidth="3" />
        </g>
      </g>

      {/* శరీరం (Torso) */}
      <rect x="-26" y="10" width="52" height="92" rx="20" fill={shirtColor} stroke="#1E293B" strokeWidth="4" />

      {/* మెడ & తల (Neck & Head Joint) */}
      <g transform={`translate(0, 8) rotate(${headTilt})`}>
        <rect x="-9" y="-14" width="18" height="20" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
        {/* ముఖం */}
        <ellipse cx="4" cy="-52" rx="36" ry="42" fill="#FDBA74" stroke="#1E293B" strokeWidth="4" />
        {/* జుట్టు */}
        <path
          d="M-32 -60 C-34 -102, 42 -102, 40 -58 C22 -78, -10 -78, -32 -60 Z"
          fill="#0F172A"
          stroke="#1E293B"
          strokeWidth="3"
        />
        {/* కళ్ళు */}
        {isBlinking ? (
          <>
            <line x1="2" y1="-56" x2="14" y2="-56" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="22" y1="-56" x2="34" y2="-56" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="8" cy="-56" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="10" cy="-56" r="3" fill="#0F172A" />
            <circle cx="28" cy="-56" r="7" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="30" cy="-56" r="3" fill="#0F172A" />
          </>
        )}
        {/* నోరు */}
        {isMouthOpen ? (
          <ellipse cx="20" cy="-32" rx="9" ry="7" fill="#991B1B" stroke="#0F172A" strokeWidth="2.5" />
        ) : (
          <path d="M12 -33 Q20 -27 28 -33" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        )}
      </g>

      {/* ముందు చేయి (Front Arm - Shoulder -> Elbow) */}
      <g transform={`translate(0, 22) rotate(${leftShoulderAngle})`}>
        <rect x="-9" y="0" width="18" height="55" rx="9" fill={shirtColor} stroke="#1E293B" strokeWidth="3.5" />
        {/* మోచేయి కీలు */}
        <g transform={`translate(0, 50) rotate(${leftElbowAngle})`}>
          <rect x="-8" y="0" width="16" height="52" rx="8" fill="#FDBA74" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="0" cy="54" r="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
        </g>
      </g>
    </g>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // సీన్ టైమ్‌లైన్:
  // 0 నుండి 150 ఫ్రేమ్‌లు (మొదటి 5 సెకన్లు): ఇద్దరు వ్యక్తులు నడుచుకుంటూ దగ్గరికి వస్తారు
  // 150 ఫ్రేమ్‌ల తర్వాత: ఆగి చేతులు ఊపుతూ మాట్లాడుకుంటారు
  const isWalkingPhase = frame < 150;

  // క్యారెక్టర్ 1 నడిచే మార్గం (ఎడమవైపు నుండి మధ్యలోకి)
  const char1X = interpolate(frame, [0, 150], [-120, 340], { extrapolateRight: 'clamp' });
  // క్యారెక్టర్ 2 నడిచే మార్గం (కుడివైపు నుండి మధ్యలోకి)
  const char2X = interpolate(frame, [0, 150], [1200, 740], { extrapolateRight: 'clamp' });

  // ఎవరు మాట్లాడుతున్నారో మారడం (ప్రతి 4 సెకన్లకు ఒకరు)
  const speakerTurn = Math.floor((frame - 150) / 120) % 2;
  const char1Talking = !isWalkingPhase && speakerTurn === 0;
  const char2Talking = !isWalkingPhase && speakerTurn === 1;

  // డైలాగ్స్
  let subtitle = "ఇద్దరూ నడుచుకుంటూ వస్తున్నారు...";
  if (!isWalkingPhase) {
    const dialogues = [
      "అరేయ్! ఈ 2D స్కెలిటన్ కదలికలు ఎంత స్మూత్‌గా ఉన్నాయో చూశావా?",
      "అవును రా! భుజం, మోచేయి, మోకాలు కీళ్ళు అచ్చం కార్టూన్ లాగే కదులుతున్నాయి!",
      "ఇక మన తెలుగు కథలకు ఏ AI టోకెన్ల అవసరం లేదు!",
      "ఈ బొమ్మల స్థానంలో మన సొంత PNG పార్ట్స్ పెడితే ఇంకా అద్భుతంగా ఉంటుంది!",
    ];
    const idx = Math.floor((frame - 150) / 120) % dialogues.length;
    subtitle = dialogues[idx];
  }

  const popScale = spring({
    frame: frame % 120,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#BAE6FD' }}>
      {/* సింపుల్ & క్లీన్ పార్క్ బ్యాక్‌గ్రౌండ్ */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* ఆకాశం & మేఘాలు */}
        <rect width="1080" height="1450" fill="#E0F2FE" />
        <circle cx="220" cy="280" r="70" fill="#FFFFFF" opacity="0.8" />
        <circle cx="290" cy="280" r="90" fill="#FFFFFF" opacity="0.8" />
        <circle cx="360" cy="280" r="65" fill="#FFFFFF" opacity="0.8" />

        {/* వెనుక కొండలు & చెట్లు */}
        <path d="M0 1350 Q300 1150 600 1350 T1080 1350 L1080 1500 L0 1500 Z" fill="#86EFAC" />
        <rect x="160" y="1050" width="35" height="320" fill="#78350F" />
        <circle cx="177" cy="1000" r="130" fill="#22C55E" />
        <rect x="880" y="1080" width="35" height="290" fill="#78350F" />
        <circle cx="897" cy="1030" r="120" fill="#16A34A" />

        {/* నడిచే రోడ్డు / పాత్ (Walking Path) */}
        <rect x="0" y="1370" width="1080" height="550" fill="#FDE68A" />
        <rect x="0" y="1370" width="1080" height="25" fill="#4ADE80" />
        <rect x="0" y="1680" width="1080" height="240" fill="#4ADE80" />

        {/* స్మూత్ 2D స్కెలిటన్ క్యారెక్టర్ 1 (ఎడమవైపు నుండి నడిచి వస్తాడు) */}
        <g transform="scale(1.65) translate(0, -450)">
          <Smooth2DSkeletonCharacter
            x={char1X / 1.65}
            y={1280}
            isWalking={isWalkingPhase}
            isTalking={char1Talking}
            shirtColor="#3B82F6"
            pantsColor="#1E293B"
          />

          {/* స్మూత్ 2D స్కెలిటన్ క్యారెక్టర్ 2 (కుడివైపు నుండి నడిచి వస్తాడు) */}
          <Smooth2DSkeletonCharacter
            x={char2X / 1.65}
            y={1280}
            isWalking={isWalkingPhase}
            isTalking={char2Talking}
            shirtColor="#F97316"
            pantsColor="#334155"
            flip={true}
          />
        </g>
      </svg>

      {/* తెలుగు డైలాగ్ క్యాప్షన్ */}
      <div
        style={{
          position: 'absolute',
          top: 420,
          width: '100%',
          textAlign: 'center',
          padding: '0 50px',
          transform: `scale(${popScale})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            padding: '24px 38px',
            borderRadius: 24,
            border: '3px solid #FACC15',
          }}
        >
          <span
            style={{
              fontFamily: 'sans-serif',
              fontSize: 46,
              color: '#FFFFFF',
              fontWeight: 'bold',
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
