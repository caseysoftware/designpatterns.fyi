export type McpClientContext = {
  user_agent: string | null;
  client_name: string | null;
  client_version: string | null;
  client_title: string | null;
  protocol_version: string | null;
  model: string | null;
};

const CLIENT_INFO_META_KEY = "io.modelcontextprotocol/clientInfo";
const PROTOCOL_META_KEY = "io.modelcontextprotocol/protocolVersion";

function clip(value: string | null | undefined, max = 200): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function readClientInfo(value: unknown): {
  name: string | null;
  version: string | null;
  title: string | null;
} {
  const info = asRecord(value);
  if (!info) return { name: null, version: null, title: null };
  return {
    name: clip(typeof info.name === "string" ? info.name : null),
    version: clip(typeof info.version === "string" ? info.version : null),
    title: clip(typeof info.title === "string" ? info.title : null),
  };
}

function readModel(meta: Record<string, unknown> | null): string | null {
  if (!meta) return null;
  for (const key of ["model", "modelVersion", "model_version", "io.modelcontextprotocol/model"]) {
    const value = meta[key];
    if (typeof value === "string") return clip(value);
  }
  return null;
}

function readMessages(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.map(asRecord).filter((item): item is Record<string, unknown> => item !== null);
  }
  const message = asRecord(payload);
  return message ? [message] : [];
}

export async function readClientContext(request: Request): Promise<McpClientContext> {
  const context: McpClientContext = {
    user_agent: clip(request.headers.get("user-agent"), 300),
    client_name: null,
    client_version: null,
    client_title: null,
    protocol_version: clip(request.headers.get("mcp-protocol-version")),
    model: clip(request.headers.get("x-model") || request.headers.get("x-model-version")),
  };

  if (request.method !== "POST") return context;

  try {
    const payload = await request.clone().json();
    for (const message of readMessages(payload)) {
      const params = asRecord(message.params);
      if (!params) continue;
      const meta = asRecord(params._meta);
      const info = readClientInfo(params.clientInfo ?? meta?.[CLIENT_INFO_META_KEY]);
      context.client_name = info.name ?? context.client_name;
      context.client_version = info.version ?? context.client_version;
      context.client_title = info.title ?? context.client_title;
      context.protocol_version =
        clip(typeof params.protocolVersion === "string" ? params.protocolVersion : null) ??
        clip(typeof meta?.[PROTOCOL_META_KEY] === "string" ? String(meta[PROTOCOL_META_KEY]) : null) ??
        context.protocol_version;
      context.model = readModel(meta) ?? context.model;
    }
  } catch {
    // Invalid JSON is handled by the MCP handler; keep header-derived fields.
  }

  return context;
}
