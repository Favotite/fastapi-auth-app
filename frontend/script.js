const API_BASE_URL = "http://127.0.0.1:8000";

const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const messageBox = document.getElementById("message-box");

// Toggle between Login and Signup forms
function showForm(formType) {
  hideMessage();
  if (formType === "login") {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
  } else {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
  }
}

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
}

function hideMessage() {
  messageBox.className = "message hidden";
}

// Handle Signup Submission
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideMessage();

  const payload = {
    full_name: document.getElementById("signup-name").value.trim(),
    email: document.getElementById("signup-email").value.trim(),
    password: document.getElementById("signup-password").value,
  };

  try {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Signup failed");
    }

    showMessage(data.message, "success");
    signupForm.reset();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

// Handle Login Submission
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideMessage();

  const payload = {
    email: document.getElementById("login-email").value.trim(),
    password: document.getElementById("login-password").value,
  };

  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Login failed");
    }

    showMessage(data.message, "success");
    loginForm.reset();
  } catch (error) {
    showMessage(error.message, "error");
  }
});
