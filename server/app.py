from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import pickle
from tensorflow.keras.preprocessing.sequence import pad_sequences
import numpy as np

try:
    model = tf.keras.models.load_model('../model-training/models/twitter_sentiment_model.keras')
    with open('../model-training/models/tokenizer.pkl', 'rb') as f:
        tokenizer = pickle.load(f)
except Exception as e:
    print(f"Error loading model or tokenizer: {e}")
    raise

app = Flask(__name__)
CORS(app)  

max_seq_length = 100


def preprocess_text(texts, tokenizer, maxlen):
    seqs = tokenizer.texts_to_sequences(texts)
    padded = pad_sequences(seqs, maxlen=maxlen, padding='post', truncating='post')
    return padded

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        texts = data.get('texts', [])

        if not texts:
            return jsonify({"error": "No texts provided"}), 400
        

        X = preprocess_text(texts, tokenizer, max_seq_length)
        

        proba = model.predict(X)
        

        labels = (proba >= 0.5).astype(int).flatten()


        response = [{"text": t, "label": int(l), "probability": float(p[0])} for t, l, p in zip(texts, labels, proba)]
        return jsonify(response)
    
    except Exception as e:
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(debug=True)
