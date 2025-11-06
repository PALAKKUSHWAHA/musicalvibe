import React from 'react';
import { Recommendation } from '../types'; // Assuming you have a type for Recommendation

interface RecommendationListProps {
  recommendations: Recommendation[];
}

const RecommendationList: React.FC<RecommendationListProps> = ({ recommendations }) => {
  return (
    <div className="recommendation-list">
      <h2>Recommended Songs and Podcasts</h2>
      <ul>
        {recommendations.map((item) => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.artist || item.host}</p>
            <a href={item.url} target="_blank" rel="noopener noreferrer">Listen Now</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendationList;