# Machine Learning Models Documentation

This directory contains the machine learning models used in the Moodify project for mood-based song and podcast recommendations. The models leverage Natural Language Processing (NLP) for sentiment analysis and machine learning techniques for personalized recommendations.

## Overview

The models are designed to analyze user input regarding their mood and preferences, and provide tailored recommendations for songs and podcasts. The integration with the Spotify API allows for seamless access to a vast library of audio content.

## Components

1. **Training Script (`train.ts`)**: This script is responsible for training the machine learning models using historical user data and feedback. It implements various algorithms to optimize the recommendation process.

2. **Feature Extraction (`features.ts`)**: This file contains functions that extract relevant features from user input and audio content. These features are crucial for the performance of the machine learning models.

## Usage

To train the models, run the following command from the `ml/src` directory:

```
ts-node train.ts
```

Ensure that all dependencies are installed and that the necessary data is available for training.

## Future Work

- Implement additional machine learning algorithms to improve recommendation accuracy.
- Enhance sentiment analysis capabilities to better understand user moods.
- Continuously update the models with new user data to refine recommendations over time.

For any questions or contributions, please refer to the main project repository.