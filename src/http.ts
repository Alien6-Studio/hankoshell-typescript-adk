/** HTTP status only; provider response bodies never become application errors. */
export class HankoHttpError extends Error {
  constructor(readonly status: number) { super(`Hanko HTTP request returned status ${status}`); }
}

/** A refused OAuth grant: only a well-formed error code and bounded reason, such as
 * the bounded-delegation `task_policy_denied`, never provider text. */
export class HankoTokenError extends HankoHttpError {
  constructor(status: number, readonly code?: string, readonly reason?: string) {
    super(status);
    if (code) this.message += `: ${code}${reason ? ` (${reason})` : ""}`;
  }
}

const oauthErrorCode = /^[a-z][a-z0-9_]{0,63}$/u;

async function oauthError(response: Response): Promise<HankoTokenError> {
  try {
    const reader = response.body?.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const part = await reader?.read();
      if (!part || part.done) break;
      size += part.value.byteLength;
      if (size > 4096) { void reader?.cancel().catch(() => undefined); return new HankoTokenError(response.status); }
      chunks.push(part.value);
    }
    const body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks))) as { error?: unknown; error_description?: unknown };
    if (body && typeof body.error === "string" && oauthErrorCode.test(body.error)) {
      const reason = typeof body.error_description === "string" && oauthErrorCode.test(body.error_description) ? body.error_description : undefined;
      return new HankoTokenError(response.status, body.error, reason);
    }
  } catch { /* fall back to the status alone */ }
  return new HankoTokenError(response.status);
}

/** Safe categories only: never retain a fetch exception or response body as cause. */
export class HankoTransportError extends Error {
  constructor(readonly reason: "aborted" | "network") {
    super(reason === "aborted" ? "Hanko HTTP request aborted" : "Hanko HTTP transport failed");
  }
}

export class HankoResponseError extends Error {}

export type HankoFetch = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;

export interface HankoHttpOptions {
  readonly fetch?: HankoFetch;
  readonly timeoutMs?: number;
  readonly maxResponseBytes?: number;
}

interface HankoRequestBehavior {
  /** Map 400/401 OAuth error responses to {@link HankoTokenError}. */
  readonly oauthErrors?: boolean;
}

/** Bound the complete request, including streamed response consumption. */
export async function requestHankoJson<T>(
  input: string | URL,
  init: RequestInit,
  options: HankoHttpOptions,
  expected: readonly number[] = [200],
  behavior: HankoRequestBehavior = {},
): Promise<T> {
  const timeout = options.timeoutMs ?? 5_000;
  const limit = options.maxResponseBytes ?? 1_048_576;
  if (!Number.isSafeInteger(timeout) || timeout < 1 || timeout > 60_000 ||
      !Number.isSafeInteger(limit) || limit < 1 || limit > 1_048_576) {
    throw new Error("Invalid Hanko HTTP limits");
  }
  const controller = new AbortController();
  const signal = init.signal ? AbortSignal.any([init.signal, controller.signal]) : controller.signal;
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  const aborted = new Promise<never>((_, reject) => {
    if (signal.aborted) reject(new HankoTransportError("aborted"));
    else signal.addEventListener("abort", () => reject(new HankoTransportError("aborted")), { once: true });
  });
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await Promise.race([aborted, (async (): Promise<T> => {
      const response = await (options.fetch ?? globalThis.fetch)(input, { ...init, redirect: "error", signal });
      signal.throwIfAborted();
      if (behavior.oauthErrors && !response.redirected && (response.status === 400 || response.status === 401)) {
        throw await oauthError(response);
      }
      if (response.redirected || !expected.includes(response.status)) {
        void response.body?.cancel().catch(() => undefined);
        throw new HankoHttpError(response.status);
      }
      if (response.status === 204 || response.status === 404) {
        void response.body?.cancel().catch(() => undefined);
        return undefined as T;
      }
      if (Number(response.headers.get("Content-Length")) > limit) {
        void response.body?.cancel().catch(() => undefined);
        throw new HankoResponseError("Hanko HTTP response exceeds its byte limit");
      }
      reader = response.body?.getReader();
      if (!reader) throw new HankoResponseError("Hanko HTTP response is empty");
      const chunks: Uint8Array[] = [];
      let size = 0;
      for (;;) {
        signal.throwIfAborted();
        const part = await reader.read();
        if (part.done) break;
        size += part.value.byteLength;
        if (size > limit) throw new HankoResponseError("Hanko HTTP response exceeds its byte limit");
        chunks.push(part.value);
      }
      const data = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { data.set(chunk, offset); offset += chunk.byteLength; }
      try {
        return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(data)) as T;
      } catch {
        throw new HankoResponseError("Hanko HTTP response is invalid JSON");
      }
    })()]);
  } finally {
    clearTimeout(timer);
    controller.abort();
    void reader?.cancel().catch(() => undefined);
  }
}
