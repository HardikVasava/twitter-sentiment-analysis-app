# 🐦 Twitter Sentiment Analysis Web App

A deep learning-based web application that analyzes the sentiment of Twitter posts (tweets) and classifies them as positive or negative. This project leverages Natural Language Processing (NLP) and deep learning models to understand and categorize the emotions behind tweets, making it a powerful tool for social media sentiment analysis.

## 📋 Table of Contents

- [Overview](#overview)
- [Dataset](#dataset)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

<a id="overview"></a>

## 🔍 Overview

This application uses a deep learning model to classify tweets from Twitter as either positive or negative. It involves several key components:

- **Text Preprocessing**: Tokenization and padding of tweet texts.
- **Deep Learning Model**: An LSTM-based neural network for sentiment classification.
- **Flask API**: A REST API for serving predictions.
- **React Frontend**: A web-based interface for users to input tweets and receive predictions.
- **Model and Tokenizer Saving**: Save the trained model and tokenizer for future use.

<a id="dataset"></a>

## 📂 Dataset

The model is trained using the Sentiment140 dataset, which contains 1.6 million labeled tweets categorized into positive (4) and negative (0) sentiments. Each tweet is labeled based on its polarity.

- **1.6 million tweets** in total
- **2 categories**:
  - `0` - Negative sentiment
  - `4` - Positive sentiment

<a id="tech-stack"></a>

## 🔧 Tech Stack

| Layer | Technologies |
|-------|---------------|
| Data Processing | pandas, numpy, scikit-learn |
| Machine Learning | TensorFlow/Keras, LSTM, Bidirectional LSTM |
| Backend API | Flask, pickle |
| Frontend | ReactJS, Axios, TailwindCSS |

<a id="features"></a>

## ✨ Features

### 🧑‍🏫 Data Processing & Preprocessing

- Tokenization of text using Keras tokenizer
- Padding of sequences for uniform input size
- Label encoding (Positive = 1, Negative = 0)

### 🤖 Deep Learning Model

- LSTM (Long Short-Term Memory) neural network
- Bidirectional layers for better context understanding
- Dropout layers for regularization
- Binary cross-entropy loss for binary classification (positive/negative sentiment)
- Model evaluation with accuracy metrics

### 🌐 Web Application

- Flask REST API to serve sentiment predictions
- React frontend with real-time sentiment prediction
- Batch prediction from one tweet per line in the web interface
- User-friendly interface with character limit indicator
- Responsive design using TailwindCSS

<a id="getting-started"></a>

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 14+
- Flask and React dependencies

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/HardikVasava/twitter-sentiment-analysis-app.git
cd twitter-sentiment-analysis
```

**2. Set up the Python environment**

```bash
cd server
pip install -r requirements.txt
```

**3. Install React dependencies**

```bash
cd ../client
npm install
```

**4. Download the dataset**

Download the Sentiment140 dataset and place it in the `data/` directory.

### Training the Model

**1. Run the training script**

```bash
cd model-training
jupyter notebook
```

**2. Execute the following notebooks in order:**

- `data_preprocessing.ipynb` - For data loading and preprocessing
- `model_training.ipynb` - To train the sentiment analysis model
- `model_evaluation.ipynb` - To evaluate the model and its performance

### Running the Application

**1. Start the Flask backend**

```bash
cd server
python app.py
```

The API will be available at `http://localhost:5000`

**2. Start the React frontend**

```bash
cd client
npm run dev
```

The web app will be available at `http://localhost:3000`

## 📊 Model Architecture

```
Sequential Model:
├── Input Layer (Embedding Layer: 100-dimensional embedding)
├── Bidirectional LSTM Layer (64 units, return_sequences=True)
├── Dropout (0.5)
├── Bidirectional LSTM Layer (32 units)
├── Dropout (0.5)
├── Dense Layer (32 units, ReLU activation)
└── Output Layer (1 unit, Sigmoid activation)
```

<a id="api-documentation"></a>

## 🔌 API Documentation

### Prediction Endpoint

**POST** `/predict`

**Request Body:**

```json
{
  "texts": [
    "I love this product!",
    "This is the worst thing ever."
  ]
}
```

**Response:**

```json
[
  {
    "text": "I love this product!",
    "label": 1,
    "probability": 0.9512
  },
  {
    "text": "This is the worst thing ever.",
    "label": 0,
    "probability": 0.2345
  }
]
```

**Response Codes:**

- `200` - Successful prediction
- `400` - Invalid input data
- `500` - Server error

<a id="usage"></a>

## 🧪 Sample Usage

### Web Interface

1. Navigate to the Twitter sentiment analyzer app
2. Type a tweet or paste one tweet per line in the text box
3. Click "Analyze Sentiment"
4. View the sentiment classification and confidence score

The multiline input is useful for reviewing small batches from CSV exports,
moderation queues, or approved TweetClaw/OpenClaw social media workflows.

### API Usage

```python
import requests

data = {
  "texts": [
    "I absolutely love this movie!",
    "I am so disappointed."
  ]
}

response = requests.post('http://localhost:5000/predict', json=data)
result = response.json()
print(f"Prediction: {result[0]['label']} with probability: {result[0]['probability']}")
```

<a id="contributing"></a>

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 for Python code
- Use ESLint configuration for JavaScript
- Write unit tests for new features
- Update documentation for API changes

## ⚠️ Disclaimer

This application is for educational purposes and is not intended for production use. Sentiment analysis models may not always be accurate, and results should not be used for critical decision-making.

---

Made with ❤️ to analyze and understand social media sentiment

Happy coding and best of luck with your sentiment analysis app! 🚀
