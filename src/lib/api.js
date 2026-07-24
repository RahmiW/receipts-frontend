import { getToken } from './auth';

const API_BASE_URL = 'http://localhost:8080';

async function postJson(path, body, fallbackErrorMessage) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the server. Is it running?');
  }

  if (!response.ok) {
    let message = fallbackErrorMessage;
    try {
      const data = await response.json();
      if (data?.message) message = data.message;
    } catch {
      // no JSON body, use default
    }
    throw new Error(message);
  }

  return response.json();
}

async function getAuthedJson(path, fallbackErrorMessage) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
  } catch {
    throw new Error('Could not reach the server. Is it running?');
  }

  if (!response.ok) {
    let message = fallbackErrorMessage;
    try {
      const data = await response.json();
      if (data?.message) message = data.message;
    } catch {
      // no JSON body, use default
    }
    throw new Error(message);
  }

  return response.json();
}

export function loginUser(userName, password) {
  return postJson('/users/login', { userName, password }, 'Incorrect username or password.');
}

export function signupUser({ userName, password, bio, preferredTags }) {
  return postJson('/users', { userName, password, bio, preferredTags }, 'Could not create account.');
}

export function getHotTakeFeed() {
  return getAuthedJson('/hottakes/feed', 'Could not load the feed.');
}
