export function withTimeoutMs(ms: number, abortController: AbortController) {
  const timer = setTimeout(() => {
    try {
      abortController.abort();
    } catch {
      // ignore
    }
  }, ms);

  return () => clearTimeout(timer);
}

