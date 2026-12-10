import BlankUserIcon from '../assets/blank-user.svg';

interface ReviewBannerProps {
  now: number;        // numbewr of MS since the epoch, as per Daten.now()
  timestamp: string;  // Review timestamp stored as UTC ISO-8601
  profilePicture: string | null;
  username: string;
}

export function ReviewBanner({ now, profilePicture, username, timestamp}: ReviewBannerProps) {
  const rtf = new Intl.RelativeTimeFormat(navigator.language, {
    numeric: 'auto',
    style: 'long',
  })

  function formatRelative(date: Date, now: number) {
    const diffMS = date.getTime() - now;
    const diffSec = Math.round(diffMS / 1000);
    const absSec = Math.abs(diffSec);

    if (absSec < 60) return rtf.format(diffSec, 'second');
    if (absSec < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
    if (absSec < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
    if (absSec < 604800) return rtf.format(Math.round(diffSec / 86400), 'day');
    if (absSec < 2592000) return rtf.format(Math.round(diffSec / 604800), 'week');
    if (absSec < 31536000) return rtf.format(Math.round(diffSec / 2592000), 'month');
    return rtf.format(Math.round(diffSec / 31536000), 'year');
  }

  return (
    <div className='flex w-full gap-x-3 p-1 mb-1 items-end font-medium border-b'>
      <button className='cursor-pointer'>
        <img
          className='w-8 h-8 rounded-full bg-gray-200 border'
          src={ profilePicture ? profilePicture : BlankUserIcon}
          alt='user profile picture'
        />
      </button>
      <button className='cursor-pointer hover:underline font-bold'>
        { username }
      </button>
      <time dateTime={ timestamp } className='relative-time text-gray-500 ml-auto'>
        { formatRelative(new Date(timestamp), now) }
      </time>
    </div>
  )
}