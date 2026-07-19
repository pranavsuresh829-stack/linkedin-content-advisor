export async function fetchJson<T = unknown>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const contentType = res.headers.get('content-type') ?? '';

  if (!contentType.includes('application/json')) {
    const text = await res.text();
    throw new Error(
      `Server returned a non-JSON response (status ${res.status}). This usually means the request crashed ` +
        `before it could respond, or hit a route that doesn't exist. First bit of the response: ${text.slice(0, 120)}`
    );
  }

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request failed (status ${res.status})`);
  }
  return data as T;
}
