type PosthogEnv = {
  POSTHOG_KEY?: string;
  POSTHOG_HOST?: string;
};

const DEFAULT_HOST = "https://us.i.posthog.com";

export function captureEvent(
  env: PosthogEnv,
  ctx: ExecutionContext,
  event: string,
  properties: Record<string, unknown>,
): void {
  const key = env.POSTHOG_KEY;
  if (!key) return;

  const host = (env.POSTHOG_HOST || DEFAULT_HOST).replace(/\/$/, "");
  const body = JSON.stringify({
    api_key: key,
    event,
    distinct_id: crypto.randomUUID(),
    properties: {
      $lib: "designpatterns-fyi-mcp",
      $process_person_profile: false,
      source: "mcp",
      ...properties,
    },
  });

  ctx.waitUntil(
    fetch(`${host}/i/v0/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    }).catch(() => undefined),
  );
}
