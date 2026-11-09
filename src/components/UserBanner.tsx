import BlankUserIcon from '../assets/blank-user.svg';

interface UserBannerProps {
  profilePicture: string | null;
  username: string;
  timestamp: string | number;
}

export function UserBanner({ profilePicture, username, timestamp}: UserBannerProps) {
  return (
    <div>
        <img
          src={ profilePicture ? profilePicture : BlankUserIcon}
          alt='user profile picture'
          className="w-8 h-8 rounded-full bg-gray-200"
        />
      <p> { username } </p>
      <p> { timestamp } </p>
    </div>
  )
}