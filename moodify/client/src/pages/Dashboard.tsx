import React, { useEffect, useState } from 'react';
import { getRecommendations } from '../services/api';
import MoodSelector from '../components/MoodSelector';
import RecommendationList from '../components/RecommendationList';

const Dashboard: React.FC = () => {
    const [mood, setMood] = useState<string>('');
    const [recommendations, setRecommendations] = useState<any[]>([]);

    useEffect(() => {
        if (mood) {
            fetchRecommendations(mood);
        }
    }, [mood]);

    const fetchRecommendations = async (selectedMood: string) => {
        try {
            const data = await getRecommendations(selectedMood);
            setRecommendations(data);
        } catch (error) {
            console.error('Error fetching recommendations:', error);
        }
    };

    return (
        <div className="dashboard">
            <h1>Your Personalized Recommendations</h1>
            <MoodSelector onMoodChange={setMood} />
            <RecommendationList recommendations={recommendations} />
        </div>
    );
};

export default Dashboard;