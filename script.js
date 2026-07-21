const API_KEY_STORAGE_KEY = "openai_api_key";

const apiKeyInput = document.getElementById("apiKey");
const toggleKeyVisibilityBtn = document.getElementById("toggleKeyVisibility");
const rememberKeyCheckbox = document.getElementById("rememberKey");
const promptInput = document.getElementById("prompt");
const modelSelect = document.getElementById("model");
const sizeSelect = document.getElementById("size");
const generateBtn = document.getElementById("generateBtn");
const errorBanner = document.getElementById("errorBanner");
const resultSection = document.getElementById("resultSection");
const spinner = document.getElementById("spinner");
const resultImage = document.getElementById("resultImage");
const downloadLink = document.getElementById("downloadLink");

function loadStoredKey() {
  const storedKey = localStorage.getItem(API_KEY_STORAGE_KEY);
  if (storedKey) {
    apiKeyInput.value = storedKey;
    rememberKeyCheckbox.checked = true;
  }
}

function persistKeyIfNeeded() {
  if (rememberKeyCheckbox.checked) {
    localStorage.setItem(API_KEY_STORAGE_KEY, apiKeyInput.value.trim());
  } else {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
  }
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.hidden = false;
}

function clearError() {
  errorBanner.hidden = true;
  errorBanner.textContent = "";
}

function setLoading(isLoading) {
  generateBtn.disabled = isLoading;
  generateBtn.textContent = isLoading ? "Generating…" : "Generate image";
  resultSection.hidden = false;
  spinner.hidden = !isLoading;
  if (isLoading) {
    resultImage.hidden = true;
    downloadLink.hidden = true;
  }
}

toggleKeyVisibilityBtn.addEventListener("click", () => {
  const isPassword = apiKeyInput.type === "password";
  apiKeyInput.type = isPassword ? "text" : "password";
  toggleKeyVisibilityBtn.textContent = isPassword ? "Hide" : "Show";
});

async function generateImage() {
  clearError();

  const apiKey = apiKeyInput.value.trim();
  const prompt = promptInput.value.trim();
  const model = modelSelect.value;
  const size = sizeSelect.value;

  if (!apiKey) {
    showError("Please enter your OpenAI API key.");
    return;
  }
  if (!prompt) {
    showError("Please enter a description of the image you want.");
    return;
  }

  persistKeyIfNeeded();
  setLoading(true);

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model, prompt, size, n: 1 }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message = data && data.error && data.error.message
        ? data.error.message
        : `Request failed with status ${response.status}.`;
      throw new Error(message);
    }

    const image = data.data && data.data[0];
    if (!image) {
      throw new Error("No image was returned by the API.");
    }

    let imageSrc;
    if (image.b64_json) {
      imageSrc = `data:image/png;base64,${image.b64_json}`;
    } else if (image.url) {
      imageSrc = image.url;
    } else {
      throw new Error("Unrecognized response format from the API.");
    }

    resultImage.src = imageSrc;
    resultImage.hidden = false;
    downloadLink.href = imageSrc;
    downloadLink.hidden = false;
  } catch (err) {
    showError(err.message || "Something went wrong while generating the image.");
  } finally {
    setLoading(false);
    spinner.hidden = true;
  }
}

generateBtn.addEventListener("click", generateImage);
promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
    generateImage();
  }
});

loadStoredKey();
