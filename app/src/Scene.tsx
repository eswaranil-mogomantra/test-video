import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const RiggedCharacter: React.FC<{
  x: number;
  y: number;
  isWalking: boolean;
  isTalking: boolean;
}> = ({ x, y, isWalking, isTalking }) => {
  const frame = useCurrentFrame();

  const walkPhase = frame * 0.22;

  // కీళ్ళ (Joints) కదలికలు
  const leftHip = isWalking ? Math.sin(walkPhase) * 32 : 0;
  const leftKnee = isWalking ? Math.max(0, Math.sin(walkPhase - 0.8) * 45) : 0;

  const rightHip = isWalking ? Math.sin(walkPhase + Math.PI) * 32 : 0;
  const rightKnee = isWalking ? Math.max(0, Math.sin(walkPhase + Math.PI - 0.8) * 45) : 0;

  const leftShoulder = isWalking
    ? Math.sin(walkPhase + Math.PI) * 28
    : isTalking
    ? -35 + Math.sin(frame * 0.25) * 20
    : 5;
  const leftElbow = isWalking
    ? -15
    : isTalking
    ? -50 + Math.cos(frame * 0.25) * 20
    : -8;

  const rightShoulder = isWalking
    ? Math.sin(walkPhase) * 28
    : isTalking
    ? -15 + Math.cos(frame * 0.2) * 12
    : -5;
  const rightElbow = isWalking ? -15 : -15;

  const bounce = isWalking ? Math.abs(Math.sin(walkPhase)) * -14 : Math.sin(frame * 0.08) * 3;
  const headTilt = isTalking ? Math.sin(frame * 0.22) * 5 : isWalking ? Math.sin(walkPhase) * 3 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + bounce,
        transform: 'scale(1.15)',
        transformOrigin: 'top center',
      }}
    >
      {/* నేలపై నీడ */}
      <div
        style={{
          position: 'absolute',
          left: 35,
          top: 560 - bounce,
          width: 170,
          height: 24,
          borderRadius: '50%',
          backgroundColor: 'rgba(0,0,0,0.35)',
        }}
      />

      {/* వెనుక కాలు (Right Leg - Hip -> Knee) */}
      <div
        style={{
          position: 'absolute',
          left: 125,
          top: 325,
          transformOrigin: 'top center',
          transform: `rotate(${rightHip}deg)`,
        }}
      >
        <Img src={staticFile('right_thigh.png')} style={{ width: 68 }} />
        <div
          style={{
            position: 'absolute',
            left: 2,
            top: 105,
            transformOrigin: 'top center',
            transform: `rotate(${rightKnee}deg)`,
          }}
        >
          <Img src={staticFile('right_leg.png')} style={{ width: 78 }} />
        </div>
      </div>

      {/* ముందు కాలు (Left Leg - Hip -> Knee) */}
      <div
        style={{
          position: 'absolute',
          left: 65,
          top: 325,
          transformOrigin: 'top center',
          transform: `rotate(${leftHip}deg)`,
        }}
      >
        <Img src={staticFile('left_thigh.png')} style={{ width: 68 }} />
        <div
          style={{
            position: 'absolute',
            left: -8,
            top: 105,
            transformOrigin: 'top center',
            transform: `rotate(${leftKnee}deg)`,
          }}
        >
          <Img src={staticFile('left_leg.png')} style={{ width: 78 }} />
        </div>
      </div>

      {/* వెనుక చేయి (Right Arm - Shoulder -> Elbow) */}
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 155,
          transformOrigin: 'top left',
          transform: `rotate(${rightShoulder}deg)`,
        }}
      >
        <Img src={staticFile('upper_right_arm.png')} style={{ width: 55 }} />
        <div
          style={{
            position: 'absolute',
            left: 10,
            top: 75,
            transformOrigin: 'top center',
            transform: `rotate(${rightElbow}deg)`,
          }}
        >
          <Img src={staticFile('lower_right_arm.png')} style={{ width: 62 }} />
        </div>
      </div>

      {/* శరీరం (Torso) */}
      <Img
        src={staticFile('torso.png')}
        style={{
          position: 'absolute',
          left: 52,
          top: 138,
          width: 155,
        }}
      />

      {/* తల (Head) */}
      <div
        style={{
          position: 'absolute',
          left: 66,
          top: 0,
          transformOrigin: 'bottom center',
          transform: `rotate(${headTilt}deg)`,
        }}
      >
        <Img src={staticFile('head.png')} style={{ width: 128 }} />
      </div>

      {/* ముందు చేయి (Left Arm - Shoulder -> Elbow) */}
      <div
        style={{
          position: 'absolute',
          left: 25,
          top: 155,
          transformOrigin: 'top right',
          transform: `rotate(${leftShoulder}deg)`,
        }}
      >
        <Img src={staticFile('upper_left_arm.png')} style={{ width: 55 }} />
        <div
          style={{
            position: 'absolute',
            left: -12,
            top: 75,
            transformOrigin: 'top center',
            transform: `rotate(${leftElbow}deg)`,
          }}
        >
          <Img src={staticFile('lower_left_arm.png')} style={{ width: 62 }} />
        </div>
      </div>
    </div>
  );
};

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // మొదటి 5 సెకన్లు నడుచుకుంటూ వచ్చి, తర్వాత ఆగి మాట్లాడతాడు
  const isWalking = frame < 150;
  const charX = interpolate(frame, [0, 150], [-250, 410], { extrapolateRight: 'clamp' });

  const dialogues = [
    "నమస్కారం! కొత్త పార్క్ బ్యాక్‌గ్రౌండ్‌లో నా 2D క్యారెక్టర్ కదులుతోంది!",
    "చూశారా... మోకాళ్లు, మోచేతులు ఎంత స్మూత్‌గా వంగుతున్నాయో!",
    "ఇదే విధంగా రెండో క్యారెక్టర్ మరియు మన తెలుగు వాయిస్ కూడా కలుపుదాం!",
  ];
  const subtitle = isWalking
    ? "పార్క్ దారిలో నడుచుకుంటూ వస్తున్నాడు..."
    : dialogues[Math.floor((frame - 150) / 150) % dialogues.length];

  const popScale = spring({
    frame: frame % 150,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill>
      {/* కొత్త 2D పార్క్ బ్యాక్‌గ్రౌండ్ ఇమేజ్ */}
      <Img
        src={staticFile('bg.png')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* కట్ చేసిన 2D క్యారెక్టర్ */}
      <RiggedCharacter x={charX} y={1020} isWalking={isWalking} isTalking={!isWalking} />

      {/* క్యాప్షన్ */}
      <div
        style={{
          position: 'absolute',
          top: 280,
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
          <span style={{ fontFamily: 'sans-serif', fontSize: 44, color: '#FFFFFF', fontWeight: 'bold' }}>
            {subtitle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
