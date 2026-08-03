interface PipMascotProps {
  mood?: 'happy' | 'thinking' | 'celebrate'
  size?: 'small' | 'medium' | 'large'
}

export function PipMascot({ mood = 'happy', size = 'medium' }: PipMascotProps) {
  const moodLabel = {
    happy: 'joyeuse',
    thinking: 'en train de réfléchir',
    celebrate: 'en train de fêter la réussite',
  }[mood]

  return (
    <div className={`pip pip--${size} pip--${mood}`} aria-label={`Pip la luciole est ${moodLabel}`} role="img">
      <svg viewBox="0 0 260 250" aria-hidden="true">
        <ellipse className="pip__shadow" cx="130" cy="226" rx="60" ry="12" />
        <g className="pip__body">
          <path className="pip__wing pip__wing--left" d="M91 91C36 60 10 101 27 143c30 9 58-3 76-31Z" />
          <path className="pip__wing pip__wing--right" d="M169 91c55-31 81 10 64 52-30 9-58-3-76-31Z" />
          <path className="pip__antenna" d="M104 63 88 31M156 63l17-32" />
          <circle className="pip__antenna-dot" cx="85" cy="25" r="8" />
          <circle className="pip__antenna-dot" cx="176" cy="25" r="8" />
          <ellipse className="pip__glow" cx="130" cy="137" rx="69" ry="76" />
          <ellipse className="pip__face" cx="130" cy="125" rx="63" ry="65" />
          <ellipse className="pip__belly" cx="130" cy="174" rx="46" ry="35" />
          <circle className="pip__cheek" cx="91" cy="137" r="10" />
          <circle className="pip__cheek" cx="169" cy="137" r="10" />
          <g className="pip__eyes">
            {mood === 'celebrate' ? (
              <>
                <path d="m96 111 10 7 10-7" />
                <path d="m144 111 10 7 10-7" />
              </>
            ) : (
              <>
                <ellipse cx="106" cy="115" rx="8" ry={mood === 'thinking' ? 6 : 10} />
                <ellipse cx="154" cy="115" rx="8" ry={mood === 'thinking' ? 6 : 10} />
                <circle className="pip__eye-shine" cx="109" cy="111" r="2.5" />
                <circle className="pip__eye-shine" cx="157" cy="111" r="2.5" />
              </>
            )}
          </g>
          {mood === 'thinking' ? (
            <circle className="pip__mouth" cx="130" cy="144" r="5" />
          ) : (
            <path className="pip__smile" d="M112 143c11 13 25 13 36 0" />
          )}
          <path className="pip__stripe" d="M94 174c24 11 48 11 72 0" />
        </g>
        {mood === 'celebrate' && (
          <g className="pip__sparkles">
            <path d="m32 58 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
            <path d="m225 47 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
            <circle cx="224" cy="108" r="5" />
            <circle cx="39" cy="118" r="4" />
          </g>
        )}
      </svg>
    </div>
  )
}
