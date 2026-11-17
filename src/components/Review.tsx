import type { Review } from "../types/review";
import { UserBanner } from "./UserBanner";

interface ReviewProps {
  review: Review;
}

export function Review({ review }: ReviewProps) {
  return (
    <div className='flex flex-col p-2 border border-red-500'>
      {/* Consider adding a userCard */}
      <UserBanner
        profilePicture={review.profilePicture}
        username={review.username}
        timestamp={review.createdAt}/>
      <div>
        <div> {review.username} </div>
      </div>
      <div> {review.notes} </div>
      <div> {review.createdAt} </div>
    </div>
  );
}