# Moodify - Mood-Based Song and Podcast Recommender

Moodify is a full-stack application that recommends songs and podcasts based on the user's current mood. It integrates with the Spotify API and utilizes Natural Language Processing (NLP) for sentiment analysis and Machine Learning (ML) for personalized recommendations.

## Features

- **Mood Selection**: Users can select their current mood, which will influence the recommendations.
- **Spotify Integration**: Access and play songs and podcasts directly from Spotify.
- **Personalized Recommendations**: Machine learning algorithms provide tailored suggestions based on user preferences and mood.
- **Sentiment Analysis**: NLP techniques analyze user input to enhance recommendation accuracy.

## Tech Stack

- **Frontend**: React, TypeScript
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB (or any preferred database)
- **Machine Learning**: Custom ML models for recommendations
- **NLP**: Sentiment analysis for mood detection
- **Containerization**: Docker for easy deployment

## Project Structure

```
moodify
├── client                # Frontend application
├── server                # Backend application
├── ml                    # Machine learning module
├── notebooks             # Jupyter notebooks for data exploration
├── docker                # Docker configurations
├── .env.example          # Example environment variables
├── .gitignore            # Git ignore file
├── package.json          # Main project configuration
└── README.md             # Project documentation
```

## Getting Started

### Prerequisites

- Node.js
- Docker (optional, for containerization)
- MongoDB (or preferred database)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd moodify
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd ../server
   npm install
   ```

4. Install dependencies for the machine learning module:
   ```
   cd ../ml
   npm install
   ```

### Running the Application

- To run the client:
  ```
  cd client
  npm start
  ```

- To run the server:
  ```
  cd server
  npm run dev
  ```

- To run the machine learning module:
  ```
  cd ml
  npm run start
  ```

### Docker

To run the application using Docker, use the following command:
```
docker-compose up
```

### Contributing

Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

### License

This project is licensed under the MIT License. See the LICENSE file for details.