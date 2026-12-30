import { API_BASE } from './appPaths';

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path.replace(/^\/api/, '')}`, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please make sure "npm run server" is running.'
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export function apiCheckEmailExists(email) {
  return apiRequest(`/api/auth/exists?email=${encodeURIComponent(email)}`);
}

export function apiRegisterUser(payload) {
  return apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function apiLoginUser(payload) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function apiLogoutUser() {
  return apiRequest('/api/auth/logout', {
    method: 'POST',
  });
}

export function apiGetMe() {
  return apiRequest('/api/auth/me');
}

export function apiCreateResetToken({ email, token }) {
  return apiRequest('/api/auth/reset-token', {
    method: 'POST',
    body: JSON.stringify({ email, token }),
  });
}

export function apiValidateResetToken({ email, token }) {
  return apiRequest(
    `/api/auth/reset-token/validate?email=${encodeURIComponent(
      email
    )}&token=${encodeURIComponent(token)}`
  );
}

export function apiResetPassword({ email, token, newPassword }) {
  return apiRequest('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ email, token, newPassword }),
  });
}

export function apiFetchNominations(email) {
  return apiRequest(`/api/nominations?email=${encodeURIComponent(email)}`);
}

export function apiSaveDraft(payload) {
  return apiRequest('/api/nominations/draft', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function apiSubmitNomination(payload) {
  return apiRequest('/api/nominations/submit', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiUploadDocuments(fileList) {
  const formData = new FormData();
  for (const file of fileList) {
    formData.append('files', file);
  }

  let response;
  try {
    response = await fetch(`${API_BASE}/uploads`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please make sure "npm run server" is running.'
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const error = new Error(data.error || `Upload failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export function apiDeleteDocument(storedName) {
  return apiRequest(`/api/uploads/${encodeURIComponent(storedName)}`, {
    method: 'DELETE',
  });
}

export function apiAdminFetchNominations() {
  return apiRequest('/api/admin/nominations');
}

export function apiAdminUpdateStatus(draftEntryId, status) {
  return apiRequest(
    `/api/admin/nominations/${encodeURIComponent(draftEntryId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
}

export function apiAdminUpdateScores(draftEntryId, scores) {
  return apiRequest(
    `/api/admin/nominations/${encodeURIComponent(draftEntryId)}/scores`,
    {
      method: 'PATCH',
      body: JSON.stringify(scores),
    }
  );
}
