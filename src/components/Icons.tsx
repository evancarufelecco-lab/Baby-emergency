type IconProps = {
  name:
    | 'choking'
    | 'sleep'
    | 'cpr'
    | 'fever'
    | 'injury'
    | 'poison'
    | 'allergy'
    | 'heart'
}

export function Icon({ name }: IconProps) {
  switch (name) {
    case 'choking':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6.5 19c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15.5 7.2c1.4.4 2.4 1.6 2.4 3.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'sleep':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 16.5h16v2.2H4z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15.5 6.2c1.6.2 2.8 1.4 3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'cpr':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12.2h2l1-2 1.6 4 1-2H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'fever':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10 13.2V6.5a2 2 0 1 1 4 0v6.7a3.2 3.2 0 1 1-4 0z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 15.2v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'injury':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4.5 20 19H4L12 4.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 10v4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="16.4" r="0.9" fill="currentColor" />
        </svg>
      )
    case 'poison':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 4.5h6v3.2l2.4 2.2v8.6a2 2 0 0 1-2 2H8.6a2 2 0 0 1-2-2V9.9L9 7.7V4.5z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 13.5h6" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )
    case 'allergy':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8.2v4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="15.4" r="0.9" fill="currentColor" />
        </svg>
      )
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z" fill="#F4EFE6" />
        </svg>
      )
  }
}
