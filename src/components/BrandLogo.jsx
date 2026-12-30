import React from 'react'

export function BrandSymbol({ variant = 'dark', size = 30 }) {
  const topColor = variant === 'light' ? '#FAF8F5' : '#1C1917'
  const bottomColor = variant === 'onOrange' ? '#1C1917' : '#EA580C'

  return (
    <svg
      width={size}
      height={Math.round(size * 0.9)}
      viewBox="0 0 64 58"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path
        d="M22 4H30C38.8366 4 46 11.1634 46 20C46 25.5228 41.5228 30 36 30H4V22C4 12.0589 12.0589 4 22 4Z"
        fill={topColor}
      />
      <path
        d="M18 32H60V36C60 45.9411 51.9411 54 42 54H34C25.1634 54 18 46.8366 18 38V32Z"
        fill={bottomColor}
      />
    </svg>
  )
}

export default function BrandLogo({ variant = 'dark', size = 32 }) {
  const textColor = variant === 'light' || variant === 'onOrange' ? '#FAF8F5' : '#1C1917'

  return (
    <span className="brand-wordmark" style={{ color: textColor }}>
      <BrandSymbol variant={variant} size={size} />
      <span>softappix</span>
    </span>
  )
}
