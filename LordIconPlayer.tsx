import React, { useRef } from 'react';
import { Player } from '@lordicon/react';

interface LordIconPlayerProps {
  src: object ; // JSON animation
  trigger?: 'hover' | 'click' | 'loop';
  onReady?: () => void;
  onComplete?: () => void;
  size?: number;
}

const LordIconPlayer: React.FC<LordIconPlayerProps> = ({
  src,
  trigger,
  onReady,
  onComplete,
  size = 48,
}) => {
  const playerRef = useRef<Player | null>(null);

  const loopHandler = () => {
    playerRef.current?.playFromBeginning();
    if (onComplete) onComplete();
  };

  const handleClick = () => {
    if (trigger === 'click') {
      playerRef.current?.playFromBeginning();
    }
  };

  const handleMouseOver = () => {
    if (trigger === 'hover') {
      playerRef.current?.playFromBeginning();
    }
  };

  const handleReady = () => {
    if (trigger === 'loop') {
      playerRef.current?.playFromBeginning();
    }
    if (onReady) onReady();
  };

  return (
    <div onClick={handleClick} onMouseOver={handleMouseOver}>
      <Player
        ref={playerRef}
        icon={src} 
        size={size}
        onReady={handleReady}
        onComplete={trigger === 'loop' ? loopHandler : onComplete}
      />
    </div>
  );
};

export default LordIconPlayer;
