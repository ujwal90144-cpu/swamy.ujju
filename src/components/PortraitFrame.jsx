import { useState } from 'react';
import { User } from 'lucide-react';
import { PERSONAL_INFO, REPLACEABLE_ASSETS } from '../data/portfolioData';

/**
 * Displays the user's real photo in either a rounded arch (Hero) or circle (About)
 * framed with a glowing Cyan -> Blue -> Violet gradient ring.
 * Never generates a fake person: falls back to a clean MES monogram emblem if
 * public/profile.jpg has not been placed yet.
 */
export default function PortraitFrame({
  variant = 'arch',
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const isArch = variant === 'arch';
  const shapeClass = isArch
    ? 'rounded-t-[9999px] rounded-b-[2.25rem]'
    : 'rounded-full';

  return (
    <div className={`relative ${className}`}>
      {/* Soft ambient radial glow matching dark suit & blue tie */}
      <div
        aria-hidden="true"
        className={`absolute -inset-3 ${shapeClass} bg-gradient-to-tr from-cyan-400/30 via-blue-500/30 to-violet-500/30 blur-2xl opacity-75`}
      />

      {/* Glowing gradient ring */}
      <div
        className={`relative p-[3px] ${shapeClass} bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)]`}
      >
        <div
          className={`relative overflow-hidden bg-[#0D1528] ${shapeClass} w-full h-full`}
        >
          {!imgFailed ? (
            <img
              src={REPLACEABLE_ASSETS.photoUrl}
              alt={`${PERSONAL_INFO.displayName} - Full Stack Developer`}
              onError={() => setImgFailed(true)}
              loading={isArch ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover ${
                isArch ? 'object-[50%_15%]' : 'object-[50%_20%]'
              } transition-transform duration-700 hover:scale-[1.03] ${shapeClass}`}
            />
          ) : (
            <div
              role="img"
              aria-label={`${PERSONAL_INFO.displayName} - Full Stack Developer`}
              className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#131F3D] via-[#0D1528] to-[#0A0F1E] px-4 text-center"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center mb-3">
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-300" />
              </div>
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-gradient">
                MES.
              </span>
              <span className="mt-1.5 text-[11px] font-mono text-slate-400 leading-snug max-w-[180px]">
                Add photo at <code className="text-cyan-300">public/profile.jpg</code>
              </span>
            </div>
          )}

          {/* Subtle navy vignette at bottom edge for seamless dark integration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#0A0F1E]/55 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
