import React, { useState } from 'react';

const MoodSelector: React.FC<{ onMoodSelect: (mood: string) => void }> = ({ onMoodSelect }) => {
    const [selectedMood, setSelectedMood] = useState<string>('');

    const moods = ['Happy', 'Sad', 'Energetic', 'Calm', 'Angry'];

    const handleMoodChange = (mood: string) => {
        setSelectedMood(mood);
        onMoodSelect(mood);
    };

    return (
        <div className="mood-selector">
            <h2>Select Your Mood</h2>
            <div className="mood-options">
                {moods.map((mood) => (
                    <button
                        key={mood}
                        className={`mood-button ${selectedMood === mood ? 'selected' : ''}`}
                        onClick={() => handleMoodChange(mood)}
                    >
                        {mood}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MoodSelector;