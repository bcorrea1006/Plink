import { useState, useEffect } from 'react';
import { Review } from './Review';
import type { PianoDetail } from '../types/piano';

interface ReviewListProps {
  piano: PianoDetail;
}

export function ReviewList({piano}: ReviewListProps) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 30000);

    return () => { clearInterval(interval); }
  }, []);

  return (
    <div>
      { piano.reviews.map((review) => <Review key={review.id} now={now} review={review} />) }
    </div>
  )
}