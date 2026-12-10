import { ReviewBanner } from "./ReviewBanner";
import type { Review } from "../types/review";

interface ReviewProps {
  now: number;
  review: Review;
}

export function Review({ now, review }: ReviewProps) {
  return (
    <div className='flex flex-col p-2 border border-red-500'>
      {/* Consider adding a userCard */}
      <ReviewBanner
        now={now}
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