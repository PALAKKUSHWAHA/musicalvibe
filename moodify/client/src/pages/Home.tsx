import React from 'react';
import MoodSelector from '../components/MoodSelector';
import RecommendationList from '../components/RecommendationList';

const Home: React.FC = () => {
    return (
        <div className="home">
            <h1>Welcome to Moodify</h1>
            <p>Select your mood to get personalized song and podcast recommendations!</p>
            <MoodSelector />
            <RecommendationList />
        </div>
    );
};

export default Home;