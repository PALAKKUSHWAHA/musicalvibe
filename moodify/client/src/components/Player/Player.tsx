import React, { useEffect, useState } from 'react';
import { useSpotify } from '../../services/spotify';
import { Track, Podcast } from '../../types';

const Player: React.FC = () => {
    const { currentTrack, currentPodcast, playTrack, playPodcast } = useSpotify();
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        if (currentTrack || currentPodcast) {
            setIsPlaying(true);
        } else {
            setIsPlaying(false);
        }
    }, [currentTrack, currentPodcast]);

    const handlePlay = () => {
        if (currentTrack) {
            playTrack(currentTrack);
        } else if (currentPodcast) {
            playPodcast(currentPodcast);
        }
    };

    const handlePause = () => {
        // Logic to pause the current playback
        setIsPlaying(false);
    };

    return (
        <div className="player">
            {isPlaying ? (
                <button onClick={handlePause}>Pause</button>
            ) : (
                <button onClick={handlePlay}>Play</button>
            )}
            {currentTrack && <div>Now Playing: {currentTrack.title} by {currentTrack.artist}</div>}
            {currentPodcast && <div>Now Playing: {currentPodcast.title} by {currentPodcast.host}</div>}
        </div>
    );
};

export default Player;