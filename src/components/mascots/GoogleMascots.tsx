import { motion } from 'framer-motion';
import type { MascotId } from '../../types/travel';

interface MascotCharacterProps {
  id: MascotId;
  size?: number;
  pose?: 'idle' | 'wave' | 'fly' | 'point' | 'celebrate' | 'back';
  className?: string;
}

function SparkySvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const isBack = pose === 'back';
  const wave = pose === 'wave' || pose === 'celebrate' || pose === 'point';

  if (isBack) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
        <ellipse cx="60" cy="110" rx="22" ry="5" fill="rgba(15,23,42,0.22)" />
        {/* Flame head from behind */}
        <path
          d="M60 12 C74 20 82 32 80 48 C80 56 72 60 60 60 C48 60 40 56 40 48 C38 34 46 22 60 12 Z"
          fill="#FF9100"
          stroke="#1E2433"
          strokeWidth="2.6"
        />
        <path d="M60 19 C69 27 72 36 69 48 C65 52 55 52 51 48 C48 37 52 27 60 19 Z" fill="#FFCA28" />
        {/* Suit legs */}
        <rect x="46" y="84" width="11" height="22" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        <rect x="63" y="84" width="11" height="22" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        {/* Suit shoulders */}
        <rect x="39" y="54" width="42" height="34" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        {/* Backpack */}
        <rect x="42" y="56" width="36" height="30" rx="9" fill="#334155" stroke="#0F172A" strokeWidth="2.4" />
        <rect x="47" y="69" width="26" height="12" rx="4" fill="#475569" stroke="#0F172A" strokeWidth="2" />
        <line x1="45" y1="60" x2="75" y2="60" stroke="#F59E0B" strokeWidth="2.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="60" cy="110" rx="23" ry="5" fill="rgba(15,23,42,0.22)" />
      {/* Flame Head */}
      <path
        d="M57 8 C63 18 76 21 79 34 C84 44 79 58 60 58 C41 58 36 44 41 34 C44 24 52 17 57 8 Z"
        fill="#FF8F00"
        stroke="#1E2433"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M58 17 C64 25 71 30 71 42 C71 50 66 54 60 54 C53 54 48 49 49 41 C50 32 54 24 58 17 Z"
        fill="#FFD54F"
      />
      {/* Legs */}
      <rect x="47" y="85" width="10" height="20" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="63" y="85" width="10" height="20" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      {/* Dark Suit Jacket */}
      <rect x="40" y="53" width="40" height="35" rx="11" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      {/* White shirt V + Red Tie */}
      <polygon points="52,53 68,53 60,72" fill="#FFFFFF" />
      <polygon points="58,54 62,54 63,70 60,74 57,70" fill="#EA4335" />
      {/* Left arm */}
      <path d="M40 59 Q28 67 32 78" fill="none" stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
      <circle cx="32" cy="79" r="5" fill="#FFB300" stroke="#1E2433" strokeWidth="2" />
      {/* Right arm waving / pointing */}
      <motion.g
        animate={wave ? { rotate: [-8, 12, -8] } : undefined}
        transition={{ repeat: Infinity, duration: 1.1 }}
        style={{ transformOrigin: '80px 58px' }}
      >
        <path
          d={wave ? 'M80 58 Q96 46 95 30' : 'M80 59 Q92 67 88 78'}
          fill="none"
          stroke="#1E293B"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle
          cx={wave ? 95 : 88}
          cy={wave ? 29 : 79}
          r="5"
          fill="#FFB300"
          stroke="#1E2433"
          strokeWidth="2"
        />
      </motion.g>
      {/* Cool Secret-Agent Sunglasses */}
      <rect x="43" y="31" width="15" height="10" rx="3" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <rect x="62" y="31" width="15" height="10" rx="3" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <line x1="58" y1="35" x2="62" y2="35" stroke="#0F172A" strokeWidth="2.5" />
      <line x1="46" y1="33" x2="52" y2="33" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="65" y1="33" x2="71" y2="33" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Confident grin */}
      <path d="M54 47 Q60 52 67 46" fill="none" stroke="#1E2433" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function DashSvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const isBack = pose === 'back';
  const flap = pose === 'fly' || pose === 'wave' || pose === 'celebrate' || pose === 'point';

  if (isBack) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
        <ellipse cx="60" cy="110" rx="22" ry="4.5" fill="rgba(15,23,42,0.2)" />
        {/* Head tuft */}
        <path d="M54 22 Q50 9 59 14 Q65 8 67 22" fill="#38BDF8" stroke="#1E2433" strokeWidth="2.4" />
        {/* Wings */}
        <path d="M35 58 Q18 52 24 74 Q32 78 40 70 Z" fill="#0284C7" stroke="#1E2433" strokeWidth="2.4" />
        <path d="M85 58 Q102 52 96 74 Q88 78 80 70 Z" fill="#0284C7" stroke="#1E2433" strokeWidth="2.4" />
        {/* Head + suit body */}
        <circle cx="60" cy="39" r="19" fill="#38BDF8" stroke="#1E2433" strokeWidth="2.4" />
        <rect x="40" y="54" width="40" height="35" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        {/* Backpack */}
        <rect x="41" y="57" width="38" height="31" rx="10" fill="#0F172A" stroke="#020617" strokeWidth="2.2" />
        <rect x="47" y="70" width="26" height="12" rx="4" fill="#334155" />
        <path d="M48 90 L44 102 M72 90 L76 102" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="60" cy="110" rx="22" ry="4.5" fill="rgba(15,23,42,0.2)" />
      {/* Crest feathers */}
      <path d="M55 21 Q50 8 60 13 Q65 7 67 20" fill="#38BDF8" stroke="#1E2433" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Left wing in suit sleeve */}
      <motion.path
        d="M37 58 Q15 48 23 73 Q31 78 40 70 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="2.5"
        animate={flap ? { rotate: [-12, 16, -12] } : { rotate: [-3, 3, -3] }}
        transition={{ repeat: Infinity, duration: flap ? 0.42 : 2.2 }}
        style={{ transformOrigin: '39px 62px' }}
      />
      {/* Right wing in suit sleeve */}
      <motion.path
        d="M83 58 Q105 48 97 73 Q89 78 80 70 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="2.5"
        animate={flap ? { rotate: [12, -16, 12] } : { rotate: [3, -3, 3] }}
        transition={{ repeat: Infinity, duration: flap ? 0.42 : 2.2 }}
        style={{ transformOrigin: '81px 62px' }}
      />
      {/* Legs */}
      <path d="M48 92 L43 102 M48 92 L49 103 M48 92 L54 101" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M72 92 L66 101 M72 92 L71 103 M72 92 L77 102" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
      {/* Suit torso */}
      <rect x="38" y="54" width="44" height="37" rx="16" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
      <polygon points="52,54 68,54 60,76" fill="#FFFFFF" />
      <polygon points="58,56 62,56 63,73 60,77 57,73" fill="#0284C7" />
      {/* Head */}
      <ellipse cx="60" cy="39" rx="22" ry="19" fill="#54C5F8" stroke="#1E2433" strokeWidth="2.5" />
      {/* Sunglasses */}
      <rect x="41" y="30" width="16" height="10.5" rx="3.5" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <rect x="63" y="30" width="16" height="10.5" rx="3.5" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <line x1="57" y1="34" x2="63" y2="34" stroke="#0F172A" strokeWidth="2.5" />
      <line x1="44" y1="32" x2="50" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="66" y1="32" x2="72" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Beak */}
      <polygon points="54,43 66,43 60,52" fill="#FBBC04" stroke="#1E2433" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

function BugdroidSvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const isBack = pose === 'back';
  const wave = pose === 'wave' || pose === 'celebrate' || pose === 'point';

  if (isBack) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
        <ellipse cx="60" cy="110" rx="22" ry="4.5" fill="rgba(15,23,42,0.2)" />
        <line x1="44" y1="26" x2="36" y2="14" stroke="#3DDC84" strokeWidth="4" strokeLinecap="round" />
        <line x1="76" y1="26" x2="84" y2="14" stroke="#3DDC84" strokeWidth="4" strokeLinecap="round" />
        <path d="M38 45 A22 22 0 0 1 82 45 Z" fill="#3DDC84" stroke="#1E2433" strokeWidth="2.4" />
        <rect x="46" y="85" width="10" height="19" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        <rect x="64" y="85" width="10" height="19" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        <rect x="37" y="49" width="46" height="39" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        {/* Green explorer backpack */}
        <rect x="41" y="54" width="38" height="32" rx="8" fill="#15803D" stroke="#0F172A" strokeWidth="2.2" />
        <rect x="47" y="68" width="26" height="12" rx="4" fill="#22C55E" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="60" cy="110" rx="22" ry="4.5" fill="rgba(15,23,42,0.2)" />
      {/* Antennas */}
      <line x1="44" y1="27" x2="36" y2="14" stroke="#3DDC84" strokeWidth="4" strokeLinecap="round" />
      <line x1="44" y1="27" x2="36" y2="14" stroke="#1E2433" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="76" y1="27" x2="84" y2="14" stroke="#3DDC84" strokeWidth="4" strokeLinecap="round" />
      <line x1="76" y1="27" x2="84" y2="14" stroke="#1E2433" strokeWidth="1.8" strokeLinecap="round" />
      {/* Legs */}
      <rect x="46" y="85" width="10" height="19" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="64" y="85" width="10" height="19" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      {/* Arms */}
      <motion.rect
        x="23"
        y="50"
        width="11"
        height="27"
        rx="5.5"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="2.4"
        animate={wave ? { rotate: [-28, 12, -28] } : undefined}
        transition={{ repeat: Infinity, duration: 1.0 }}
        style={{ transformOrigin: '28px 52px' }}
      />
      <rect x="86" y="50" width="11" height="27" rx="5.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="28.5" cy="79" r="5" fill="#3DDC84" stroke="#1E2433" strokeWidth="2" />
      <circle cx="91.5" cy="79" r="5" fill="#3DDC84" stroke="#1E2433" strokeWidth="2" />
      {/* Dark Suit Jacket */}
      <path d="M38 49 H82 V83 Q82 88 76 88 H44 Q38 88 38 83 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
      <polygon points="52,49 68,49 60,72" fill="#FFFFFF" />
      <polygon points="58,50 62,50 63,69 60,73 57,69" fill="#4285F4" />
      {/* Dome Head */}
      <path d="M38 44 A22 22 0 0 1 82 44 Z" fill="#3DDC84" stroke="#1E2433" strokeWidth="2.5" />
      {/* Sunglasses */}
      <rect x="42" y="29" width="15" height="9.5" rx="3" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <rect x="63" y="29" width="15" height="9.5" rx="3" fill="#0F172A" stroke="#020617" strokeWidth="2" />
      <line x1="57" y1="33" x2="63" y2="33" stroke="#0F172A" strokeWidth="2.5" />
      <line x1="45" y1="31" x2="51" y2="31" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="66" y1="31" x2="72" y2="31" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      {/* Headset mic */}
      <path d="M82 36 Q87 40 76 43" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PegmanSvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const isWaving = pose === 'wave' || pose === 'celebrate';
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="60" cy="110" rx="22" ry="5" fill="rgba(15,23,42,0.18)" />
      <path d="M44 50 Q60 59 76 50 L82 62 Q68 65 60 58 Z" fill="#EA4335" />
      <rect x="47" y="78" width="10" height="26" rx="5" fill="#F9AB00" stroke="#1E2433" strokeWidth="2.5" />
      <rect x="63" y="78" width="10" height="26" rx="5" fill="#F9AB00" stroke="#1E2433" strokeWidth="2.5" />
      <rect x="42" y="48" width="36" height="36" rx="14" fill="#FBBC04" stroke="#1E2433" strokeWidth="2.5" />
      <line x1="46" y1="50" x2="73" y2="74" stroke="#1E2433" strokeWidth="2.5" />
      <rect x="61" y="66" width="14" height="10" rx="3" fill="#4285F4" stroke="#1E2433" strokeWidth="2" />
      <circle cx="68" cy="71" r="2.6" fill="#FFFFFF" />
      <motion.path
        d={isWaving ? 'M43 54 Q24 42 26 26' : 'M43 54 Q30 62 32 76'}
        fill="none"
        stroke="#FBBC04"
        strokeWidth="10"
        strokeLinecap="round"
        animate={isWaving ? { rotate: [-6, 10, -6] } : undefined}
        transition={{ repeat: Infinity, duration: 1.1 }}
        style={{ transformOrigin: '43px 54px' }}
      />
      <path d="M77 54 Q90 64 87 76" fill="none" stroke="#FBBC04" strokeWidth="10" strokeLinecap="round" />
      <circle cx="60" cy="31" r="18" fill="#FBBC04" stroke="#1E2433" strokeWidth="2.5" />
      <path d="M43 24 Q60 11 77 24 Z" fill="#4285F4" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="53.5" cy="32" r="2.5" fill="#1E2433" />
      <circle cx="66.5" cy="32" r="2.5" fill="#1E2433" />
      <path d="M54 38 Q60 43 66 38" fill="none" stroke="#1E2433" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function DinoSvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const isActive = pose === 'fly' || pose === 'celebrate';
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="58" cy="110" rx="25" ry="5" fill="rgba(15,23,42,0.18)" />
      <path d="M42 74 Q22 72 15 56 Q24 62 42 64 Z" fill="#34A853" stroke="#1E2433" strokeWidth="2.5" strokeLinejoin="round" />
      <motion.g animate={isActive ? { y: [0, -3, 0] } : undefined} transition={{ repeat: Infinity, duration: 0.45 }}>
        <rect x="46" y="84" width="11" height="20" rx="4" fill="#2E9448" stroke="#1E2433" strokeWidth="2.5" />
        <rect x="63" y="84" width="11" height="20" rx="4" fill="#34A853" stroke="#1E2433" strokeWidth="2.5" />
      </motion.g>
      <path d="M40 50 Q38 88 58 88 Q79 88 78 58 Q77 44 62 44 Z" fill="#34A853" stroke="#1E2433" strokeWidth="2.5" />
      <path d="M56 54 Q69 55 70 78 Q58 83 51 74 Z" fill="#BCE8C8" />
      <rect x="48" y="16" width="44" height="30" rx="9" fill="#34A853" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="64" cy="27" r="4" fill="#FFFFFF" stroke="#1E2433" strokeWidth="2" />
      <circle cx="65" cy="27" r="2" fill="#1E2433" />
      <path d="M71 38 L88 38" stroke="#1E2433" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="90" cy="64" r="6" fill="#FBBC04" stroke="#1E2433" strokeWidth="2" />
    </svg>
  );
}

function GopherSvg({ pose }: { pose: MascotCharacterProps['pose'] }) {
  const bounce = pose === 'celebrate' || pose === 'wave';
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <ellipse cx="60" cy="110" rx="24" ry="5" fill="rgba(15,23,42,0.18)" />
      <circle cx="37" cy="30" r="8" fill="#00ADD8" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="83" cy="30" r="8" fill="#00ADD8" stroke="#1E2433" strokeWidth="2.5" />
      <rect x="33" y="23" width="54" height="77" rx="27" fill="#00ADD8" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="48" cy="43" r="10.5" fill="#FFFFFF" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="72" cy="43" r="10.5" fill="#FFFFFF" stroke="#1E2433" strokeWidth="2.5" />
      <circle cx="50" cy="43" r="4" fill="#1E2433" />
      <circle cx="70" cy="43" r="4" fill="#1E2433" />
      <ellipse cx="60" cy="56" rx="10" ry="6.5" fill="#FDE68A" stroke="#1E2433" strokeWidth="2" />
      <rect x="55" y="61" width="5" height="6.5" rx="1.5" fill="#FFFFFF" stroke="#1E2433" strokeWidth="1.8" />
      <rect x="60" y="61" width="5" height="6.5" rx="1.5" fill="#FFFFFF" stroke="#1E2433" strokeWidth="1.8" />
      <motion.g animate={bounce ? { y: [0, -3, 0] } : undefined} transition={{ repeat: Infinity, duration: 0.9 }}>
        <path d="M44 76 H76 Q75 91 60 91 Q45 91 44 76 Z" fill="#EA4335" stroke="#1E2433" strokeWidth="2.2" />
        <ellipse cx="60" cy="76" rx="16" ry="3.5" fill="#FEF3C7" stroke="#1E2433" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}

export function MascotCharacter({
  id,
  size = 64,
  pose = 'idle',
  className = '',
}: MascotCharacterProps) {
  const idleAnimation =
    pose === 'fly'
      ? { y: [0, -8, 0], rotate: [-4, 4, -4] }
      : pose === 'celebrate'
        ? { y: [0, -10, 0], scale: [1, 1.06, 1] }
        : pose === 'back'
          ? { y: [0, -3, 0] }
          : { y: [0, -4, 0] };

  return (
    <motion.div
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center select-none ${className}`}
      animate={idleAnimation}
      transition={{
        repeat: Infinity,
        duration: pose === 'fly' ? 1.4 : 2.8,
        ease: 'easeInOut',
      }}
    >
      {id === 'sparky' && <SparkySvg pose={pose} />}
      {id === 'dash' && <DashSvg pose={pose} />}
      {id === 'bugdroid' && <BugdroidSvg pose={pose} />}
      {id === 'pegman' && <PegmanSvg pose={pose} />}
      {id === 'dino' && <DinoSvg pose={pose} />}
      {id === 'gopher' && <GopherSvg pose={pose} />}
    </motion.div>
  );
}

export function MascotTrioSquad({
  size = 92,
  pose = 'celebrate',
}: {
  size?: number;
  pose?: 'wave' | 'celebrate' | 'back';
}) {
  return (
    <div className="inline-flex items-end justify-center">
      <div className="-mr-3">
        <MascotCharacter id="sparky" size={size} pose={pose} />
      </div>
      <div className="z-10">
        <MascotCharacter id="dash" size={Math.round(size * 0.92)} pose={pose} />
      </div>
      <div className="-ml-3">
        <MascotCharacter id="bugdroid" size={size} pose={pose} />
      </div>
    </div>
  );
}
