import type { NetworkClient, NetworkRequestOptions } from '@sudobility/types';

export function workspaceHeaders(
  headers: NetworkRequestOptions['headers'],
  workspaceId: string | null,
): NetworkRequestOptions['headers'] {
  return workspaceId ? { ...headers, 'X-Entity-Id': workspaceId } : headers;
}

/** Attaches the workspace to an authenticated API surface without changing its transport. */
export function workspaceNetwork(
  inner: NetworkClient,
  getWorkspaceId: () => string | null,
): NetworkClient {
  const scoped = (options?: NetworkRequestOptions | null) => ({
    ...options,
    headers: workspaceHeaders(options?.headers, getWorkspaceId()),
  });
  return {
    request: (url, options) => inner.request(url, scoped(options)),
    get: (url, options) => inner.get(url, scoped(options)),
    post: (url, body, options) => inner.post(url, body, scoped(options)),
    put: (url, body, options) => inner.put(url, body, scoped(options)),
    delete: (url, options) => inner.delete(url, scoped(options)),
  };
}
