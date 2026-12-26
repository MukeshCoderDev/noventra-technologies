import type { CSSProperties } from 'react';

interface MiniRobotSceneProps {
  active: boolean;
}

interface BotBodyProps {
  variant: 'teal' | 'gold' | 'ivory' | 'dark';
  number?: string;
  facing?: 'left' | 'right';
  playState: CSSProperties;
  armClass?: string;
  legMode?: 'run' | 'stand';
  holdingFlag?: boolean;
  holdingKiteString?: boolean;
  showVisorEyes?: boolean;
}

const BOT_PALETTES = {
  teal: {
    head: '#084145',
    body: '#084145',
    stripe: '#BD7D22',
    visor: '#FDF6ED',
    eye: '#084145',
    limb: '#0E5A5F',
    antenna: '#E0A343',
    text: '#FDF6ED',
  },
  gold: {
    head: '#FDF6ED',
    body: '#E0A343',
    stripe: '#084145',
    visor: '#084145',
    eye: '#F4C76E',
    limb: '#084145',
    antenna: '#BD7D22',
    text: '#062D30',
  },
  ivory: {
    head: '#FDF6ED',
    body: '#FDF6ED',
    stripe: '#BD7D22',
    visor: '#084145',
    eye: '#F4C76E',
    limb: '#0E5A5F',
    antenna: '#084145',
    text: '#084145',
  },
  dark: {
    head: '#0E5A5F',
    body: '#0B2326',
    stripe: '#E0A343',
    visor: '#FDF6ED',
    eye: '#BD7D22',
    limb: '#084145',
    antenna: '#F4C76E',
    text: '#FDF6ED',
  },
};

function MiniBot({
  variant,
  number,
  facing = 'right',
  playState,
  armClass = '',
  legMode = 'run',
  holdingFlag = false,
  holdingKiteString = false,
}: BotBodyProps) {
  const p = BOT_PALETTES[variant];
  const flip = facing === 'left' ? 'scaleX(-1)' : undefined;

  return (
    <svg
      width="32"
      height="38"
      viewBox="0 0 34 40"
      fill="none"
      style={{ transform: flip }}
      className="overflow-visible drop-shadow-[0_1px_1px_rgba(6,45,48,0.14)]"
    >
      {/* Antenna */}
      <line x1="16" y1="7" x2="13.8" y2="2.5" stroke="#062D30" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="13.4" cy="2.2" r="2" fill={p.antenna} stroke="#062D30" strokeWidth="0.95" />

      {/* Head */}
      <rect x="8.5" y="7" width="16.5" height="12" rx="4.6" fill={p.head} stroke="#062D30" strokeWidth="1.4" />
      <path d="M12.5 7.6H20.5" stroke={p.stripe} strokeWidth="2" strokeLinecap="round" />

      {/* Visor oriented forward */}
      <rect x="13" y="10.2" width="10.8" height="5.8" rx="2.3" fill={p.visor} />
      <circle cx="17.2" cy="13.1" r="1.15" fill={p.eye} />
      <circle cx="21.1" cy="13.1" r="1.15" fill={p.eye} />

      {/* Front arm (+ optional pennant flag or kite hand) */}
      <g style={{ transformOrigin: '22px 23px', ...playState }} className={armClass}>
        <path
          d={holdingKiteString ? 'M22 22.5L28.5 16.5' : 'M22 23L29.5 19'}
          stroke="#062D30"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d={holdingKiteString ? 'M22 22.5L28.5 16.5' : 'M22 23L29.5 19'}
          stroke={p.stripe}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle
          cx={holdingKiteString ? 29 : 30}
          cy={holdingKiteString ? 16 : 18.6}
          r="1.75"
          fill="#FDF6ED"
          stroke="#062D30"
          strokeWidth="1"
        />
        {holdingFlag && (
          <g>
            <line x1="30" y1="18.6" x2="30" y2="3" stroke="#062D30" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M30 3.5L41 7.5L30 11.5Z" fill="#BD7D22" stroke="#062D30" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="33.5" cy="7.5" r="1.2" fill="#FDF6ED" />
          </g>
        )}
      </g>

      {/* Back arm */}
      <path d="M10.5 23L6.2 26.8" stroke="#062D30" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10.5 23L6.2 26.8" stroke={p.limb} strokeWidth="1.2" strokeLinecap="round" />

      {/* Torso */}
      <rect x="10" y="20" width="13.5" height="11.5" rx="3.2" fill={p.body} stroke="#062D30" strokeWidth="1.4" />
      <rect x="10.7" y="23.4" width="12.1" height="2.6" fill={p.stripe} />
      {number ? (
        <text
          x="16.8"
          y="30"
          textAnchor="middle"
          fontSize="4.6"
          fontWeight="700"
          fill={p.text}
          fontFamily="JetBrains Mono, monospace"
        >
          {number}
        </text>
      ) : (
        <circle cx="16.8" cy="28.7" r="1.3" fill={p.text} opacity="0.85" />
      )}

      {/* Legs */}
      {legMode === 'run' ? (
        <>
          <g style={{ transformOrigin: '13.5px 31px', ...playState }} className="robot-leg-a">
            <rect x="11.6" y="31" width="3.8" height="6" rx="1.6" fill={p.limb} stroke="#062D30" strokeWidth="1.15" />
          </g>
          <g style={{ transformOrigin: '19.5px 31px', ...playState }} className="robot-leg-b">
            <rect x="17.8" y="31" width="3.8" height="6" rx="1.6" fill={p.limb} stroke="#062D30" strokeWidth="1.15" />
          </g>
        </>
      ) : (
        <>
          <rect x="11.6" y="31" width="3.8" height="5.8" rx="1.6" fill={p.limb} stroke="#062D30" strokeWidth="1.15" />
          <rect x="17.8" y="31" width="3.8" height="5.8" rx="1.6" fill={p.limb} stroke="#062D30" strokeWidth="1.15" />
        </>
      )}
    </svg>
  );
}

/**
 * Lively 9-robot miniature playground placed right around Slide 3's team and sunlit desk
 * (2 kite flyers beside the standing woman, 4 rugby players dashing along the desk lip,
 * 1 hovering propeller scout bot in the sunlit air, 1 gliding scooter bot, and 1 flag cheerer).
 * GPU-only CSS keyframes; pauses automatically when Slide 3 is inactive or reduced motion is enabled.
 */
export function MiniRobotScene({ active }: MiniRobotSceneProps) {
  const playState: CSSProperties = {
    animationPlayState: active ? 'running' : 'paused',
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 z-[15] select-none overflow-hidden"
    >
      {/* 1. Hovering Propeller Scout Bot floating playfully in the sunlit space left of the standing woman */}
      <div
        style={playState}
        className="absolute top-[14%] left-[48%] xl:left-[46%] flex flex-col items-center robot-hover-drift"
      >
        <svg width="36" height="40" viewBox="0 0 36 40" fill="none" className="overflow-visible">
          {/* Spinning top rotor */}
          <line x1="18" y1="10" x2="18" y2="5" stroke="#062D30" strokeWidth="1.3" />
          <g style={{ transformOrigin: '18px 4.5px', ...playState }} className="robot-rotor-spin">
            <ellipse cx="18" cy="4.5" rx="11" ry="1.8" fill="#BD7D22" fillOpacity="0.85" stroke="#062D30" strokeWidth="0.9" />
          </g>
          <circle cx="18" cy="4.5" r="1.6" fill="#FDF6ED" stroke="#062D30" strokeWidth="0.9" />
          {/* Round friendly pod body */}
          <rect x="8.5" y="10" width="19" height="14" rx="7" fill="#FDF6ED" stroke="#062D30" strokeWidth="1.4" />
          <rect x="11.5" y="13" width="13" height="6.8" rx="3.4" fill="#084145" />
          <circle cx="15.2" cy="16.4" r="1.3" fill="#F4C76E" />
          <circle cx="20.8" cy="16.4" r="1.3" fill="#F4C76E" />
          {/* Little wings / ears */}
          <rect x="5" y="14.5" width="3.5" height="5" rx="1.5" fill="#BD7D22" stroke="#062D30" strokeWidth="1" />
          <rect x="27.5" y="14.5" width="3.5" height="5" rx="1.5" fill="#BD7D22" stroke="#062D30" strokeWidth="1" />
          {/* Thruster puff dots */}
          <circle cx="15" cy="27.5" r="1.6" fill="#E0A343" opacity="0.8" className="robot-puff-a" style={playState} />
          <circle cx="21" cy="28.5" r="1.2" fill="#084145" opacity="0.45" className="robot-puff-b" style={playState} />
          <circle cx="18" cy="31.5" r="1" fill="#BD7D22" opacity="0.6" className="robot-puff-a" style={playState} />
        </svg>
      </div>

      {/* 1b. Full-Sky Opening-Ceremony Helicopter Robot flying across the entire horizon towing an "AI ERA" banner and trailing flowers in its wake */}
      <div
        style={{ containerType: 'inline-size' }}
        className="absolute inset-x-0 top-[1.2%] h-[190px] pointer-events-none overflow-hidden z-20"
      >
        <div
          style={{ ...playState, animationDelay: '-2.6s' }}
          className="absolute top-[6px] left-[-185px] flex items-center robot-heli-sky-pass"
        >
          {/* Fluttering editorial silk aerial banner towed cleanly behind the helicopter */}
          <div className="relative flex items-center -mr-[6px] -mt-[3px]">
            <div
              style={playState}
              className="relative flex items-center gap-1.5 rounded-l-[3px] border border-[#BD7D22]/75 bg-[#FDF6ED]/95 px-2.5 py-[3px] shadow-[0_2px_8px_-2px_rgba(8,65,69,0.18)] robot-banner-flutter"
            >
              {/* Swallow-tail notch on the trailing left edge */}
              <svg
                width="8"
                height="20"
                viewBox="0 0 8 20"
                fill="none"
                className="absolute -left-[7px] top-[-1px] h-[calc(100%+2px)]"
              >
                <path
                  d="M8 0H0L4.2 10L0 20H8"
                  fill="#FDF6ED"
                  fillOpacity="0.95"
                  stroke="#BD7D22"
                  strokeOpacity="0.75"
                  strokeWidth="1"
                />
              </svg>
              <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22]" />
              <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#084145] leading-none whitespace-nowrap">
                AI ERA
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22]" />
            </div>
            {/* Taut gold tow-line linking banner to tail boom */}
            <svg width="26" height="10" viewBox="0 0 26 10" fill="none" className="shrink-0">
              <path d="M0 1L26 5L0 9" stroke="#BD7D22" strokeWidth="0.9" strokeOpacity="0.85" />
            </svg>
          </div>

          {/* Flying Helicopter Robot facing forward (right) across the sky */}
          <div className="relative w-[68px] shrink-0">
            <svg
              width="68"
              height="46"
              viewBox="0 0 68 46"
              fill="none"
              className="overflow-visible drop-shadow-[0_2px_3px_rgba(6,45,48,0.16)]"
            >
              {/* Main top rotor mast + spinning blades */}
              <line x1="36" y1="15" x2="36" y2="7" stroke="#062D30" strokeWidth="1.8" strokeLinecap="round" />
              <g style={{ transformOrigin: '36px 6.5px', ...playState }} className="robot-rotor-spin">
                <ellipse cx="36" cy="6.5" rx="26" ry="2.2" fill="#BD7D22" fillOpacity="0.82" stroke="#062D30" strokeWidth="0.9" />
              </g>
              <circle cx="36" cy="6.5" r="2.2" fill="#FDF6ED" stroke="#062D30" strokeWidth="1" />

              {/* Tail boom & spinning tail fin rotor */}
              <path d="M21 22L6 17" stroke="#062D30" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M21 22L6 17" stroke="#E0A343" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M6 17L4 12" stroke="#084145" strokeWidth="2.4" strokeLinecap="round" />
              <g style={{ transformOrigin: '4.5px 12px', ...playState }} className="robot-tail-rotor">
                <circle cx="4.5" cy="12" r="4.6" stroke="#BD7D22" strokeWidth="1.4" strokeDasharray="3 2" fill="#FDF6ED" fillOpacity="0.45" />
              </g>
              <circle cx="4.5" cy="12" r="1.4" fill="#062D30" />

              {/* Rounded helicopter robot fuselage */}
              <rect x="20" y="13" width="32" height="19" rx="9" fill="#084145" stroke="#062D30" strokeWidth="1.5" />
              <path d="M25 14.2H47" stroke="#E0A343" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

              {/* Front friendly robot visor & glowing eyes looking warmly down */}
              <rect x="33" y="16.5" width="16.5" height="10" rx="4.5" fill="#FDF6ED" />
              <circle cx="39" cy="21.5" r="1.6" fill="#084145" />
              <circle cx="44.8" cy="21.5" r="1.6" fill="#084145" />
              <circle cx="39.5" cy="21" r="0.55" fill="#F4C76E" />
              <circle cx="45.3" cy="21" r="0.55" fill="#F4C76E" />

              {/* Side emblem */}
              <circle cx="27" cy="22.5" r="2.6" fill="#BD7D22" stroke="#FDF6ED" strokeWidth="0.8" />

              {/* Landing skids */}
              <line x1="27" y1="32" x2="25" y2="38" stroke="#062D30" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="44" y1="32" x2="46" y2="38" stroke="#062D30" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M19 38.5H53Q56.5 38.5 57.5 35.5" stroke="#062D30" strokeWidth="1.7" strokeLinecap="round" fill="none" />

              {/* Cute flower-dropper chute basket underneath */}
              <path d="M31 32H41L39.5 37H32.5L31 32Z" fill="#E0A343" stroke="#062D30" strokeWidth="1.15" strokeLinejoin="round" />
              <circle cx="33.8" cy="34.4" r="1.1" fill="#D96B52" />
              <circle cx="36.2" cy="34.8" r="1.1" fill="#FDF6ED" />
              <circle cx="38.4" cy="34.2" r="1" fill="#084145" />
            </svg>

            {/* Trailing opening-ceremony wake of flowers & petals drifting softly across the sky behind the heli */}
            <div className="absolute top-[33px] left-[-18px] h-[142px] w-[124px] overflow-visible">
              {[
                { left: '44%', delay: '0s', dur: '2.9s', cls: 'robot-flower-wake-a', type: 'blossom', color: '#E0A343' },
                { left: '50%', delay: '0.32s', dur: '3.2s', cls: 'robot-flower-wake-b', type: 'blossom', color: '#D96B52' },
                { left: '46%', delay: '0.68s', dur: '3.0s', cls: 'robot-flower-wake-c', type: 'petal', color: '#FDF6ED' },
                { left: '40%', delay: '1.05s', dur: '3.5s', cls: 'robot-flower-wake-a', type: 'petal', color: '#BD7D22' },
                { left: '53%', delay: '1.4s', dur: '2.8s', cls: 'robot-flower-wake-b', type: 'blossom', color: '#E58A70' },
                { left: '47%', delay: '1.78s', dur: '3.3s', cls: 'robot-flower-wake-c', type: 'blossom', color: '#F4C76E' },
                { left: '42%', delay: '2.1s', dur: '3.1s', cls: 'robot-flower-wake-a', type: 'petal', color: '#084145' },
                { left: '51%', delay: '2.45s', dur: '3.4s', cls: 'robot-flower-wake-b', type: 'petal', color: '#E0A343' },
                { left: '45%', delay: '0.5s', dur: '3.6s', cls: 'robot-flower-wake-c', type: 'blossom', color: '#FDF6ED' },
                { left: '48%', delay: '1.22s', dur: '2.95s', cls: 'robot-flower-wake-a', type: 'petal', color: '#D96B52' },
                { left: '39%', delay: '1.95s', dur: '3.25s', cls: 'robot-flower-wake-b', type: 'blossom', color: '#E0A343' },
                { left: '55%', delay: '2.7s', dur: '3.05s', cls: 'robot-flower-wake-c', type: 'petal', color: '#BD7D22' },
              ].map((flower, idx) => (
                <div
                  key={idx}
                  style={{
                    left: flower.left,
                    animationDelay: flower.delay,
                    animationDuration: flower.dur,
                    ...playState,
                  }}
                  className={`absolute top-0 ${flower.cls}`}
                >
                  {flower.type === 'blossom' ? (
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="2.7" r="2.1" fill={flower.color} stroke="#062D30" strokeWidth="0.45" />
                      <circle cx="9.1" cy="5.1" r="2.1" fill={flower.color} stroke="#062D30" strokeWidth="0.45" />
                      <circle cx="7.9" cy="8.9" r="2.1" fill={flower.color} stroke="#062D30" strokeWidth="0.45" />
                      <circle cx="4.1" cy="8.9" r="2.1" fill={flower.color} stroke="#062D30" strokeWidth="0.45" />
                      <circle cx="2.9" cy="5.1" r="2.1" fill={flower.color} stroke="#062D30" strokeWidth="0.45" />
                      <circle
                        cx="6"
                        cy="6"
                        r="1.5"
                        fill={flower.color === '#E0A343' || flower.color === '#F4C76E' ? '#FDF6ED' : '#E0A343'}
                      />
                    </svg>
                  ) : (
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path
                        d="M1 3C2 0.8 5.5 0.5 7 3C5.5 5.5 2 5.2 1 3Z"
                        fill={flower.color}
                        stroke="#062D30"
                        strokeWidth="0.4"
                      />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Dual Kite-Flying Robots standing right beside the stacked books & left woman */}
      {/* Kite Bot A — faces LEFT, soaring a tall teal/gold kite cleanly in the open sunlit space (clear of description text) */}
      <div
        style={playState}
        className="absolute bottom-[3px] left-[46%] xl:left-[44%] flex flex-col items-center robot-kite-walk-left"
      >
        <div className="relative">
          <svg
            width="52"
            height="176"
            viewBox="0 0 52 176"
            fill="none"
            className="absolute bottom-[22px] right-[10px] overflow-visible"
          >
            {/* Delicate diagonal string rising cleanly into open sunlit sky clear of headline/body text */}
            <path d="M50 170Q36 106 24 28" stroke="#0B2326" strokeWidth="0.95" strokeOpacity="0.45" fill="none" />
            <g style={{ transformOrigin: '24px 28px', ...playState }} className="robot-kite-sway-a">
              <path d="M24 38C18 45 29 52 21 60C15 66 22 72 18 78" stroke="#062D30" strokeWidth="0.9" strokeOpacity="0.55" fill="none" />
              <path d="M18.5 48L24 46L21.8 51Z" fill="#BD7D22" />
              <path d="M24.2 57L19.5 55.5L21.5 60.2Z" fill="#084145" />
              <path d="M18 66L22.2 65.2L20.5 69.5Z" fill="#E0A343" />
              {/* Diamond kite */}
              <polygon points="24,8 36,24 24,24" fill="#084145" />
              <polygon points="24,8 12,24 24,24" fill="#BD7D22" />
              <polygon points="24,40 36,24 24,24" fill="#E0A343" />
              <polygon points="24,40 12,24 24,24" fill="#FDF6ED" />
              <polygon points="24,8 36,24 24,40 12,24" stroke="#062D30" strokeWidth="1.25" strokeLinejoin="round" />
              <line x1="24" y1="8" x2="24" y2="40" stroke="#062D30" strokeWidth="0.8" />
              <line x1="12" y1="24" x2="36" y2="24" stroke="#062D30" strokeWidth="0.8" />
            </g>
          </svg>
          <MiniBot variant="teal" facing="left" holdingKiteString playState={playState} />
        </div>
        <div className="h-[3.5px] w-6 -mt-[2px] rounded-full bg-[#0B2326]/16" />
      </div>

      {/* Kite Bot B — faces RIGHT beside the green-shirt woman, second kite crisscrossing playfully */}
      <div
        style={playState}
        className="absolute bottom-[3px] left-[49.5%] xl:left-[47.5%] flex flex-col items-center robot-kite-walk-right"
      >
        <div className="relative">
          <svg
            width="74"
            height="156"
            viewBox="0 0 74 156"
            fill="none"
            className="absolute bottom-[22px] left-[16px] overflow-visible"
          >
            <path d="M4 150Q26 92 42 26" stroke="#0B2326" strokeWidth="0.9" strokeOpacity="0.45" fill="none" />
            <g style={{ transformOrigin: '42px 26px', ...playState }} className="robot-kite-sway-b">
              <path d="M42 35C47 41 37 47 44 54C48 58 43 63 46 67" stroke="#062D30" strokeWidth="0.85" strokeOpacity="0.55" fill="none" />
              <path d="M45 43L40 41.5L42.2 46Z" fill="#084145" />
              <path d="M40.5 51.5L45.2 50.5L43.5 54.8Z" fill="#BD7D22" />
              {/* Smaller crisscrossing kite */}
              <polygon points="42,10 52,23 42,23" fill="#FDF6ED" />
              <polygon points="42,10 32,23 42,23" fill="#0E5A5F" />
              <polygon points="42,36 52,23 42,23" fill="#BD7D22" />
              <polygon points="42,36 32,23 42,23" fill="#E0A343" />
              <polygon points="42,10 52,23 42,36 32,23" stroke="#062D30" strokeWidth="1.2" strokeLinejoin="round" />
              <line x1="42" y1="10" x2="42" y2="36" stroke="#062D30" strokeWidth="0.75" />
              <line x1="32" y1="23" x2="52" y2="23" stroke="#062D30" strokeWidth="0.75" />
            </g>
          </svg>
          <MiniBot variant="gold" facing="right" holdingKiteString playState={playState} />
        </div>
        <div className="h-[3.5px] w-6 -mt-[2px] rounded-full bg-[#0B2326]/16" />
      </div>

      {/* 3. Lively 4-Bot Rugby Mini-Match scaled cleanly on 1024px-1279px laptops so it never overlaps the scooter bot */}
      <div className="absolute bottom-[2px] left-[54.5%] xl:left-[57.5%] w-[268px] h-[82px] origin-bottom-left scale-[0.8] xl:scale-100">
        {/* Ball ground shadow following arc */}
        <div
          style={playState}
          className="absolute bottom-[2px] left-[36px] h-[3.2px] w-4 rounded-full bg-[#0B2326]/20 robot-rugby-shadow"
        />

        {/* Spinning gold rugby ball arcing across the front edge of the laptop */}
        <div
          style={playState}
          className="absolute bottom-[24px] left-[36px] z-20 robot-rugby-ball"
        >
          <svg width="14" height="9.5" viewBox="0 0 13 9" fill="none">
            <ellipse cx="6.5" cy="4.5" rx="5.6" ry="3.6" fill="#BD7D22" stroke="#062D30" strokeWidth="1.15" />
            <path d="M4.2 4.5H8.8" stroke="#FDF6ED" strokeWidth="0.95" strokeLinecap="round" />
            <path d="M5.2 3.3V5.7M6.5 3.1V5.9M7.8 3.3V5.7" stroke="#FDF6ED" strokeWidth="0.75" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bot #07 — Teal striker running right & tossing */}
        <div style={playState} className="absolute bottom-0 left-[2px] flex flex-col items-center robot-rugby-left">
          <MiniBot variant="teal" number="07" facing="right" armClass="robot-throw-left" playState={playState} />
          <div className="h-[3.5px] w-7 -mt-[2px] rounded-full bg-[#0B2326]/18" />
        </div>

        {/* Bot #04 — Dark teal defender bobbing defensively in center-left, facing LEFT */}
        <div style={playState} className="absolute bottom-[2px] left-[88px] flex flex-col items-center robot-defender-weave">
          <MiniBot variant="dark" number="04" facing="left" armClass="robot-arm-wave" playState={playState} />
          <div className="h-[3px] w-6 -mt-[2px] rounded-full bg-[#0B2326]/16" />
        </div>

        {/* Bot #09 — Ivory winger dashing playfully left-to-right & back in center-right */}
        <div style={playState} className="absolute bottom-[1px] left-[152px] flex flex-col items-center robot-winger-dash">
          <MiniBot variant="ivory" number="09" facing="right" playState={playState} />
          <div className="h-[3px] w-6 -mt-[2px] rounded-full bg-[#0B2326]/16" />
        </div>

        {/* Bot #11 — Gold catcher on right facing LEFT to catch & return the pass */}
        <div style={playState} className="absolute bottom-0 right-[2px] flex flex-col items-center robot-rugby-right">
          <MiniBot variant="gold" number="11" facing="left" armClass="robot-throw-right" playState={playState} />
          <div className="h-[3.5px] w-7 -mt-[2px] rounded-full bg-[#0B2326]/18" />
        </div>
      </div>

      {/* 4. Right side right beside the sitting girl & plant: Gliding Scooter Bot + Flag Cheerer */}
      {/* Scooter Bot zipping smoothly left-to-right and turning back */}
      <div
        style={playState}
        className="absolute bottom-[3px] right-[10.5%] xl:right-[11.5%] flex flex-col items-center origin-bottom scale-[0.85] xl:scale-100 robot-scooter-glide"
      >
        <div className="relative flex flex-col items-center">
          <MiniBot variant="ivory" facing="left" legMode="stand" playState={playState} />
          {/* Little gold & teal hover-board/scooter deck */}
          <svg width="34" height="8" viewBox="0 0 34 8" fill="none" className="-mt-[3px]">
            <rect x="2" y="1" width="30" height="4" rx="2" fill="#084145" stroke="#062D30" strokeWidth="1.1" />
            <circle cx="8" cy="5.8" r="2" fill="#BD7D22" stroke="#062D30" strokeWidth="0.9" />
            <circle cx="26" cy="5.8" r="2" fill="#BD7D22" stroke="#062D30" strokeWidth="0.9" />
          </svg>
        </div>
        <div className="h-[3px] w-8 -mt-[1px] rounded-full bg-[#0B2326]/16" />
      </div>

      {/* Flag Cheerer Bot hopping safely inside the right edge beside the plant */}
      <div
        style={playState}
        className="absolute bottom-[3px] right-[2.2%] xl:right-[3.5%] flex flex-col items-center origin-bottom scale-[0.9] xl:scale-100 robot-scout-hop"
      >
        <MiniBot variant="gold" facing="left" holdingFlag armClass="robot-flag-wave" legMode="stand" playState={playState} />
        <div
          style={playState}
          className="h-[3.5px] w-6 -mt-[2px] rounded-full bg-[#0B2326]/18 robot-shadow-pulse"
        />
      </div>
    </div>
  );
}
