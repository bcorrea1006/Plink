import type { PianoDetail } from '../types/piano';
import { motion, type HTMLMotionProps } from 'motion/react';
import { PianoOverview } from './PianoOverview';
import { ReviewList } from './ReviewList';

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
        absolute top-0 right-0 h-full w-100 border-2 z-400 flex flex-col cursor-auto
        ${isLight ? 'bg-white text-black' : 'bg-[#2c2c2c] text-white'}
      `}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top banner */}
      <div className='p-4 pr-20 border-b flex shrink-0
        justify-between items-baseline'>
        <h1 className='font-bold'>{ piano.name }</h1>
        <button onClick={onClose} className='text-gray-500 hover:text-black'>
          ✕
        </button>
      </div>

      {/* Overview and Reviews section */}
      <div className='p-4 pr-20 flex flex-col min-h-0'>
        <PianoOverview piano={piano} />
        <ReviewList piano={piano} />
      </div>
    </motion.div>
  );
}
