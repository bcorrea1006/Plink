import { useEffect} from 'react';
import BlankUserIcon from '../assets/blank-user.svg';
import { input } from 'motion/react-client';

interface ReviewBannerProps {
  profilePicture: string | null;
  username: string;
  timestamp: string;
}

function isoToString(isoString: string) {
  const date = new Date(isoString);
  const readable = date.toLocaleString(undefined, {
    dateStyle: 'medium',
  })
  return readable;
}

function refreshAllTimestamps() {
  return 0;
}

export function ReviewBanner({ profilePicture, username, timestamp}: ReviewBannerProps) {
  /**
   * TODO: Move timestamp logic up a level to whatever component owns Reviews (PianoPanel?)
   *  Parent calculates Date.now(), then passes that to the child so it can
   *  display its relative "time ago"
   *  This way, useRef isn't needed at all and only need a useEffect to send a
   *  new "now" prop every 30 seconds triggering a re-render of every Review
   * 
   * Note: if > 2 levels of prop drilling consider useContext hook instead
   */

  // TODO: Add useEffect hook for refreshing the time stamps
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('refreshing timestamp');
    }, 30000);

    return () => {
      clearInterval(interval);
    }
  }, []);

  const getTimeSincePost = (createdAt: string) => {
    const MIN = 60;
    const HOUR = MIN * 60;
    const DAY = HOUR * 24;
    const WEEK = DAY * 7;
    const MONTH = WEEK * 4;
    const YEAR = MONTH * 12;
    // 1) Get createdAt from ISO8601 -> timestamp in seconds (A)
    console.log("createdAt: ", createdAt);
    const timestampA = Math.floor(Date.parse(createdAt) / 1000);
    console.log("timestamp A: ", timestampA);
    // 2) Get current time in number format (B)
    const timestampB = Math.floor(Date.now() / 1000);
    console.log("timestamp B: ", timestampB);
    // 3) Subtract A from B to get total elapsed time (C) in seconds
    const elapsedTime = timestampB - timestampA;
    // 4) Figure out which unit to use (sec, min, hr, d, w, m, yr)
    // 5) Return a string of the format "x unit ago"
    console.log("elapsed time: ", elapsedTime);
    console.log("YEAR: ", YEAR);
    console.log("elapsedTime % YEAR: ", (elapsedTime % YEAR));
    if (elapsedTime < HOUR) {
      return Math.floor(elapsedTime / MIN) + 'min ago';
    } else if (elapsedTime < DAY) {
      return Math.floor(elapsedTime / HOUR) + 'hr ago';
    } else if (elapsedTime < WEEK) {
      return Math.floor(elapsedTime / DAY) + 'd ago';
    } else if (elapsedTime < MONTH) {
      return Math.floor(elapsedTime / WEEK) + 'w ago';
    } else if (elapsedTime < YEAR) {
      return Math.floor(elapsedTime / MONTH) + 'mo ago';
    } else {
      console.log("elapsed time: ", elapsedTime);
      // console.log("Now: ", Date.parse(Date.now() / 1000))
      return Math.floor(elapsedTime / YEAR) + ' yr ago';
    }
  }

  const rtf = new Intl.RelativeTimeFormat(navigator.language, {
    numeric: 'auto',
    style: 'long',
  })

  function formatRelative(date: Date) {
    const diffMS = date.getTime() - Date.now();
    const diffSec = Math.round(diffMS / 1000);
    const absSec = Math.abs(diffSec);

    if (absSec < 60) return rtf.format(diffSec, 'second');
    if (absSec < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
    if (absSec < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
    if (absSec < 2592000) return rtf.format(Math.round(diffSec / 86400), 'day');
    if (absSec < 31536000) return rtf.format(Math.round(diffSec / 2592000), 'month');
    return rtf.format(Math.round(diffSec / 31536000), 'year');
  }

  function refreshAllTimestamps() {
    document.querySelectorAll('time.relative-time').forEach((el) => {
      const iso = el.getAttribute('dateTime');
      if (!iso) return;
      el.textContent = formatRelative(new Date(iso));
    });
  }

  return (
    <div className='flex w-full gap-x-3 border p-1 items-end font-medium'>
      <button className='cursor-pointer'>
        <img
          className="w-8 h-8 rounded-full bg-gray-200"
          src={ profilePicture ? profilePicture : BlankUserIcon}
          alt='user profile picture'
        />
      </button>
      <button className='cursor-pointer hover:underline'>
        { username }
      </button>
      {/* <p className='font-light'> { getTimeSincePost(timestamp) } </p> */}
      <time dateTime={timestamp} className='relative-time'>
        { isoToString(timestamp) }
      </time>
    </div>
  )
}