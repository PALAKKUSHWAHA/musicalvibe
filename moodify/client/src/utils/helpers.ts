export const getMoodBasedRecommendations = (mood: string) => {
    // Placeholder function to simulate fetching recommendations based on mood
    const recommendations = {
        happy: ['Song A', 'Song B', 'Podcast A'],
        sad: ['Song C', 'Song D', 'Podcast B'],
        relaxed: ['Song E', 'Song F', 'Podcast C'],
        energetic: ['Song G', 'Song H', 'Podcast D'],
    };
    return recommendations[mood] || [];
};

export const formatRecommendation = (recommendation: string) => {
    // Format the recommendation for display
    return `🎵 ${recommendation}`;
};

export const analyzeSentiment = (text: string) => {
    // Placeholder function for sentiment analysis
    // In a real application, this would call an NLP service
    const positiveWords = ['happy', 'great', 'love', 'awesome'];
    const negativeWords = ['sad', 'bad', 'hate', 'terrible'];

    const positiveCount = positiveWords.filter(word => text.includes(word)).length;
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;

    return positiveCount > negativeCount ? 'positive' : 'negative';
};