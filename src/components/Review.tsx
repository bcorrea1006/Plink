import type { Review } from "../types/review";

interface ReviewProps {
  review: Review;
}

export function Review({ review }: ReviewProps) {
  return (
    <div className='flex flex-col p-2'>
      <div> {review.username} </div>
      <div> {review.notes} </div>
      <div> {review.createdAt} </div>
    </div>
  );
}