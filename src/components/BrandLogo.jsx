import React from 'react'

export function BrandSymbol({ variant = 'dark', size = 30 }) {
  const topColor = variant === 'light' || variant === 'onOrange' ? '#FAF8F5' : '#1C1917'
  const bottomColor = variant === 'onOrange' ? '#1C1917' : '#EA580C'

  return (
    <svg
      width={size}
      height={Math.round(size * 0.9)}
      viewBox="0 0 80 72"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path
        d="M17 0H47C56.389 0 64 7.611 64 17C64 26.389 56.389 34 47 34L0 34V17C0 7.611 7.611 0 17 0Z"
        fill={topColor}
      />
      <path
        d="M63 72H33C23.611 72 16 64.389 16 55C16 45.611 23.611 38 33 38H80V55C80 64.389 72.389 72 63 72Z"
        fill={bottomColor}
      />
    </svg>
  )
}

export default function BrandLogo({ variant = 'dark', size = 32 }) {
  const logoSrc =
    variant === 'light'
      ? '/assets/softappix-main-logo-for-dark-background.svg'
      : variant === 'onOrange'
        ? '/assets/softappix-main-logo-for-orange-background.svg'
        : '/assets/softappix-main-logo.svg'

  const width = Math.round(size * (470.4 / 92))

  return (
    <span className="brand-wordmark">
      <img
        src={logoSrc}
        alt="softappix"
        width={width}
        height={size}
        className="brand-logo-img"
        style={{ height: `${size}px`, width: 'auto', display: 'block' }}
      />
    </span>
  )
}
