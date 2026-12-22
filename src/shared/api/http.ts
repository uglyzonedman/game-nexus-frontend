// Базовый HTTP-клиент поверх нативного fetch.
// Работает и в Server, и в Client Components; на сервере поддерживает кэш Next.js (next.tags, cache).

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

const DEFAULT_TIMEOUT_MS = 15_000;

type QueryValue = string | number | boolean | null | undefined;

export type RequestOptions = Omit<RequestInit, "body" | "method"> & {
  /** Query-параметры: null/undefined пропускаются, массивы — повторяющимся ключом */
  params?: Record<string, QueryValue | QueryValue[]>;
  /** Тело запроса: объект уйдёт как JSON, FormData/Blob/строка — как есть */
  body?: unknown;
  /** Таймаут в мс, 0 — без таймаута */
  timeout?: number;
};

/** Ошибка ответа сервера (статус не 2xx) или сети/таймаута (status = 0) */
export class ApiError<T = unknown> extends Error {
  readonly status: number;
  readonly data?: T;

  constructor(message: string, status: number, data?: T) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function buildUrl(path: string, params?: RequestOptions["params"]): string {
  const url = new URL(path, API_URL);
  for (const [key, value] of Object.entries(params ?? {})) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item != null) url.searchParams.append(key, String(item));
    }
  }
  return url.toString();
}

function isRawBody(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof URLSearchParams ||
    body instanceof ArrayBuffer
  );
}

async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const text = await response.text();
  if (!text) return undefined;
  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  return isJson ? JSON.parse(text) : text;
}

async function request<T>(
  method: string,
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    params,
    body,
    timeout = DEFAULT_TIMEOUT_MS,
    headers,
    signal,
    ...init
  } = options;

  const finalHeaders = new Headers(headers);
  if (!finalHeaders.has("Accept"))
    finalHeaders.set("Accept", "application/json");

  let finalBody: BodyInit | undefined;
  if (body !== undefined) {
    if (isRawBody(body)) {
      finalBody = body;
    } else {
      finalBody = JSON.stringify(body);
      finalHeaders.set("Content-Type", "application/json");
    }
  }

  const signals = [
    signal,
    timeout > 0 ? AbortSignal.timeout(timeout) : undefined,
  ].filter((s): s is AbortSignal => s != null);

  let response: Response;
  try {
    response = await fetch(buildUrl(path, params), {
      // Куки (сессия, refresh-токен) уходят на API и с другого origin
      credentials: "include",
      ...init,
      method,
      headers: finalHeaders,
      body: finalBody,
      signal: signals.length ? AbortSignal.any(signals) : undefined,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new ApiError("Сервер не ответил вовремя", 0);
    }
    if (error instanceof DOMException && error.name === "AbortError")
      throw error;
    throw new ApiError("Нет соединения с сервером", 0);
  }

  const data = await parseBody(response);

  if (!response.ok) {
    const serverMessage =
      data && typeof data === "object" && "message" in data
        ? String(data.message)
        : "";
    const message = serverMessage || `Ошибка ${response.status}`;
    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

export const http = {
  get: <T>(path: string, options?: Omit<RequestOptions, "body">) =>
    request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PUT", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>("DELETE", path, options),
};
