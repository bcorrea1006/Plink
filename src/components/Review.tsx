import { ReviewBanner } from "./ReviewBanner";
import type { Review } from "../types/review";

interface ReviewProps {
  now: number;
  review: Review;
}

export function Review({ now, review }: ReviewProps) {
  return (
    <div className='flex flex-col p-1 my-2 border'>
      {/* Consider adding a userCard */}
      <ReviewBanner
        now={now}
        profilePicture={review.profilePicture}
        username={review.username}
        timestamp={review.createdAt}/>
      <div className='flex flex-col'>
        <div> <b>rating: </b>({review.rating} / 5)</div>
        <div> <b>tuning: </b>{review.tuning}% </div>
        <div> <b>access: </b>{review.access} </div>
        <div className='mt-1'> {review.notes} </div>
      </div>
    </div>
  );
}