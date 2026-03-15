function BrandLogo({
  size = 'md',
  showWordmark = false,
  subtitle = '',
  centered = false,
  textTone = 'auto',
  className = ''
}) {
  const sizeClasses = {
    sm: {
      wrapper: 'w-8 h-8 rounded-lg',
      icon: 'w-4 h-4',
      title: 'text-sm font-semibold tracking-tight',
      subtitle: 'text-[10px]'
    },
    md: {
      wrapper: 'w-10 h-10 rounded-xl',
      icon: 'w-5 h-5',
      title: 'text-base font-bold tracking-tight',
      subtitle: 'text-[11px]'
    },
    lg: {
      wrapper: 'w-14 h-14 rounded-2xl',
      icon: 'w-7 h-7',
      title: 'text-3xl font-extrabold tracking-tight',
      subtitle: 'text-sm'
    },
    xl: {
      wrapper: 'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl',
      icon: 'w-8 h-8 sm:w-10 sm:h-10',
      title: 'text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight',
      subtitle: 'text-base sm:text-lg'
    }
  };

  const selectedSize = sizeClasses[size] || sizeClasses.md;

  const titleToneClass =
    textTone === 'light' ? 'text-white' : textTone === 'dark' ? 'text-slate-900' : '';
  const subtitleToneClass =
    textTone === 'light' ? 'text-white/55' : textTone === 'dark' ? 'text-slate-500' : '';
  const autoTitleStyle = textTone === 'auto' ? { color: 'var(--color-text-primary)' } : undefined;
  const autoSubtitleStyle = textTone === 'auto' ? { color: 'var(--color-text-tertiary)' } : undefined;

  return (
    <div className={`flex items-center gap-3 ${centered ? 'justify-center text-center' : ''} ${className}`}>
      <div className={`relative ${selectedSize.wrapper}`}>
        <div className="absolute inset-0 rounded-[inherit] ring-1 ring-slate-300/25" aria-hidden="true"></div>
        <div
          className="relative w-full h-full rounded-[inherit] border shadow-lg flex items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #0f172a 0%, #1e3a8a 58%, #155e75 100%)',
            borderColor: 'rgba(148, 163, 184, 0.4)',
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.28)'
          }}
        >
          <div className="absolute inset-0.5 rounded-[inherit] bg-linear-to-br from-white/12 via-transparent to-transparent" aria-hidden="true"></div>
          <svg className={selectedSize.icon} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 10.4L14 5L24 10.4" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.2 21.6H21.8" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M8.7 12.4V20.2" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M13.9 12.4V20.2" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M19.1 12.4V20.2" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M6.2 12.4H21.8" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {showWordmark && (
        <div className={centered ? 'text-center' : 'min-w-0'}>
          <p className={`${selectedSize.title} ${titleToneClass}`} style={autoTitleStyle}>StudentHub</p>
          {subtitle && (
            <p className={`${selectedSize.subtitle} ${subtitleToneClass} ${centered ? '' : 'truncate max-w-40 sm:max-w-none'}`} style={autoSubtitleStyle}>
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default BrandLogo;
