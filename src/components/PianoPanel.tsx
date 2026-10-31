import type { PianoDetail } from '../types/piano';
import { motion, type HTMLMotionProps } from 'motion/react';
import { PianoOverview } from './PianoOverview';
import { Review } from './Review';

interface PianoPanelProps extends HTMLMotionProps<'div'> {
  isOpen: boolean;
  onClose: () => void;
  isLight: boolean;
  piano: PianoDetail
};

export function PianoPanel({
  isOpen,
  onClose,
  isLight,
  piano,
  ...motionProps
}: PianoPanelProps) {
  return (
    <motion.div {...motionProps}
      className={`
        fixed top-0 right-0 h-full w-100 shadow-xl z-1000
        ${isLight ? 'bg-white text-black' : 'bg-[#2c2c2c] text-white'}
      `}
      onClick={(e) => e.stopPropagation()}
    >
      <div className='flex flex-col'>
        {/* Top banner */}
        <div className='p-4 pr-20 border-b flex justify-between items-baseline'>
          <h2 className='text-lg font-bold'>{ piano.name }</h2>
          <button onClick={onClose} className='text-gray-500 hover:text-black'>
            ✕
          </button>
        </div>

        {/* Overview and Reviews section */}
        <div className='p-4 pr-20'>
          <PianoOverview piano={piano} />
          {piano.reviews.map((review) => ( <Review review={review}/> ))}
        </div>

      </div>
    </motion.div>
  );
}
