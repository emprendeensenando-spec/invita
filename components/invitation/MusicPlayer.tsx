import React, { useState, useRef, useEffect } from 'react';

interface MusicPlayerProps {
  audioUrl: string;
  autoPlay: boolean;
}

const PlayIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>);
const PauseIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1H8zm3 0a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1h-1z" clipRule="evenodd" /></svg>);

const MusicPlayer: React.FC<MusicPlayerProps> = ({ audioUrl, autoPlay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (autoPlay) {
      const playPromise = audioRef.current?.play();
      if (playPromise !== undefined) {
        playPromise.then(_ => setIsPlaying(true))
          .catch(error => {
            console.log("Autoplay was prevented.");
            setIsPlaying(false);
          });
      }
    }
  }, [autoPlay, audioUrl]);
  
  useEffect(() => {
     if(audioRef.current) {
        audioRef.current.src = audioUrl;
        if(isPlaying){
            audioRef.current.play().catch(e => console.log("Error playing new audio"));
        }
     }
  }, [audioUrl]);


  const togglePlayPause = () => {
    const wasPlaying = isPlaying;
    if (wasPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.error("Play failed", e));
    }
    setIsPlaying(!wasPlaying);
  };
  
  return (
    <div className="fixed bottom-6 left-6 z-50">
       <audio ref={audioRef} src={audioUrl} loop />
       <button
        onClick={togglePlayPause}
        className="flex items-center justify-center w-14 h-14 bg-purple-700/80 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-purple-800 transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
};

export default MusicPlayer;