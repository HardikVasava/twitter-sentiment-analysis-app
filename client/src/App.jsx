import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const MAX_TWEET_LENGTH = 280;

function App() {
  const [texts, setTexts] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const tweetLines = texts
    .split(/\r?\n/)
    .map((text) => text.trim())
    .filter(Boolean);
  const longestTweetLength = tweetLines.reduce(
    (maxLength, text) => Math.max(maxLength, text.length),
    0,
  );
  const remainingChars = MAX_TWEET_LENGTH - longestTweetLength;
  const hasOverlongTweet = tweetLines.some(
    (text) => text.length > MAX_TWEET_LENGTH,
  );

  const handleInputChange = (event) => {
    setTexts(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (tweetLines.length === 0 || hasOverlongTweet) return;

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await axios.post("http://localhost:5000/predict", {
        texts: tweetLines,
      });
      setResults(response.data);
    } catch {
      setError("An error occurred while fetching results.");
    } finally {
      setLoading(false);
    }
  };

  const getSentimentStyles = (label) => {
    switch (label) {
      case 1:
        return { text: "Positive", color: "text-green-500", emoji: "😊" };
      case 0:
        return { text: "Negative", color: "text-red-500", emoji: "😞" };
      case 2:
        return { text: "Neutral", color: "text-gray-500", emoji: "😐" };
      default:
        return { text: "Unknown", color: "text-gray-400", emoji: "❓" };
    }
  };

  const highlightTweetText = (text) => {
    const hashtagRegex = /#[\w]+/g;
    const mentionRegex = /@[\w]+/g;
    const urlRegex = /(https?:\/\/[^\s]+)/g;

    return text
      .split(/(\s+)/)
      .map((word, idx) => {
        if (hashtagRegex.test(word)) {
          return (
            <span key={idx} className="text-blue-500 font-semibold">
              {word}
            </span>
          );
        }
        if (mentionRegex.test(word)) {
          return (
            <span key={idx} className="text-green-500 font-semibold">
              {word}
            </span>
          );
        }
        if (urlRegex.test(word)) {
          return (
            <a
              key={idx}
              href={word}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-purple-600 break-words"
            >
              {word}
            </a>
          );
        }
        return word;
      });
  };

  return (
    <div className="App flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-2xl w-full backdrop-blur-md bg-white/70 p-8 md:p-10 rounded-3xl shadow-2xl border border-blue-200 transition-all">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-blue-700 mb-6 tracking-tight">
          ✨ Tweet Sentiment Analyzer
        </h1>

        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            className="w-full p-4 mb-2 border border-blue-200 focus:ring-2 focus:ring-blue-400 outline-none rounded-xl resize-none bg-white shadow-sm placeholder-gray-400 text-base sm:text-lg"
            placeholder="Paste one tweet per line - hashtags, mentions & emojis welcome!"
            value={texts}
            onChange={handleInputChange}
            rows="5"
          />
          <div
            className={`text-sm mb-4 ${
              remainingChars < 20 ? "text-red-500" : "text-gray-500"
            } text-right font-medium`}
          >
            {hasOverlongTweet
              ? `${Math.abs(remainingChars)} characters over the per-tweet limit`
              : `${remainingChars} characters remaining on the longest line`}
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md disabled:opacity-60"
            disabled={
              loading || tweetLines.length === 0 || hasOverlongTweet
            }
          >
            {loading
              ? "Analyzing..."
              : `🔍 Analyze ${
                  tweetLines.length > 1 ? `${tweetLines.length} Tweets` : "Sentiment"
                }`}
          </button>
        </form>

        {error && (
          <div className="mt-4 text-red-500 text-center font-medium animate-pulse">
            {error}
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-4 text-center">
              📊 Analysis Results
            </h2>
            <ul className="space-y-6">
              {results.map((result, index) => {
                const { text, label, probability } = result;
                const sentiment = getSentimentStyles(label);

                return (
                  <li
                    key={index}
                    className="p-5 bg-white rounded-xl shadow-md border-l-4 border-blue-300 break-words"
                  >
                    <p className="text-gray-800 mb-3 italic break-words">
                      "{highlightTweetText(text)}"
                    </p>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-2 sm:gap-0">
                      <span
                        className={`font-bold text-lg flex items-center space-x-2 ${sentiment.color}`}
                        aria-label={`Sentiment: ${sentiment.text}`}
                      >
                        <span
                          role="img"
                          aria-hidden="true"
                          className="text-2xl animate-pulse"
                        >
                          {sentiment.emoji}
                        </span>
                        <span>{sentiment.text}</span>
                      </span>
                      <span className="text-sm text-gray-500 whitespace-nowrap">
                        Confidence: {(probability * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(probability * 100).toFixed(0)}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
