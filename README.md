# EmotionSense

EmotionSense is a browser-based text emotion detector that classifies an English
sentence into one of six emotions: joy, sadness, anger, love, fear, or surprise.
The models were trained on 16,000 sentences using a Bag of Words representation.

## Model performance

| Model | Test accuracy | Available in the web app |
|---|---:|---|
| Logistic Regression | 88.88% | Yes |
| SVM | 82.25% | Training result only |
| Naive Bayes | 76.78% | Yes |

The browser app runs entirely on the client using exported weights. No API key,
database, or backend service is required.

## Technologies and topics

`python` `pandas` `numpy` `nlp` `nltk` `machine-learning` `scikit-learn`
`bag-of-words` `text-classification` `emotion-detection` `javascript`
`html` `css`

## Run locally

### Quick start

From this project folder, start a local HTTP server:

```powershell
cd emotion_project/NLP_project/web
python -m http.server 8000
```

Then open <http://127.0.0.1:8000/> in a browser.

You can also open `web/index.html` directly; a local server is recommended for
consistent browser behavior.

## Using the app

1. Enter or paste an English sentence.
2. Choose Logistic Regression or Naive Bayes.
3. Select **Detect emotion** or press Enter.
4. Review the predicted emotion and probability bars.

The app also includes example sentences, recent-sentence history, and dark mode.

## Project structure

- `Emotion.ipynb` - model training, evaluation, and weight export
- `train.txt` - local training data
- `models/` - trained `.pkl` model files
- `web/index.html` - application page
- `web/style.css` - layout and theme styles
- `web/app.js` - text processing and prediction interface
- `web/model.js` - exported vocabulary and browser-ready model weights
- `screenshots/` - interface previews

## Screenshots

### home
![home](screenshots/01_home.png)

### joy
![joy](screenshots/02_joy.png)

### sadness
![sadness](screenshots/03_sadness.png)

### anger
![anger](screenshots/04_anger.png)

### love
![love](screenshots/05_love.png)

### fear
![fear](screenshots/06_fear.png)

### surprise
![surprise](screenshots/07_surprise.png)

### naive_bayes
![naive_bayes](screenshots/08_naive_bayes.png)

### dark_mode
![dark_mode](screenshots/09_dark_mode.png)

### mobile
![mobile](screenshots/10_mobile.png)
