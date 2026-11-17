import BlankUserIcon from '../assets/blank-user.svg';

interface UserBannerProps {
  profilePicture: string | null;
  username: string;
  timestamp: string;
}

export function UserBanner({ profilePicture, username, timestamp}: UserBannerProps) {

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
      <p className='font-light'> { getTimeSincePost(timestamp) } </p>
    </div>
  )
}