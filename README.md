# Description → Image

A tiny single-page app that turns a text description into an AI-generated
image using OpenAI's Images API. It's plain HTML/CSS/JS — no build step, no
backend server.

## Running it

Just open `index.html` in a browser, or serve the folder with any static
file server, e.g.:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Usage

1. Get an OpenAI API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys).
2. Paste it into the "OpenAI API key" field.
3. Type a description of the image you want.
4. Pick a model (`gpt-image-1`, `dall-e-3`, or `dall-e-2`) and a size.
5. Click **Generate image**.

## About your API key

The app calls `https://api.openai.com/v1/images/generations` directly from
your browser using the key you enter. There is no backend, so:

- Your key is **never sent anywhere except OpenAI's API**.
- If you check "Remember key on this device", it's saved in your browser's
  `localStorage` only — it is never committed to this repo or sent to any
  other server.
- Because this is a client-side app, anyone with access to your browser or
  this deployed page's network traffic could see the key. Don't use this
  app with an API key on a shared or public computer.
