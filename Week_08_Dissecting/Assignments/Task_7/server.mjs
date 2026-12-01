import { createInterface } from 'node:readline';

const tool = {
  name: 'make_greeting',
  description: 'Return a greeting for the supplied name.',
  inputSchema: {
    type: 'object',
    properties: { name: { type: 'string', minLength: 1, maxLength: 80 } },
    required: ['name'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true },
};

function respond(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n');
}

function handle(request) {
  const { id, method, params } = request;
  if (id === undefined) return; // Notifications do not receive replies.

  switch (method) {
    case 'initialize':
      respond({ id, result: {
        protocolVersion: '2025-11-25',
        capabilities: { tools: {} },
        serverInfo: { name: 'week08-demo', version: '1.0.0' },
      } });
      break;
    case 'ping':
      respond({ id, result: {} });
      break;
    case 'tools/list':
      respond({ id, result: { tools: [tool] } });
      break;
    case 'tools/call': {
      const args = params?.arguments;
      if (params?.name !== tool.name) {
        respond({ id, error: { code: -32602, message: 'Unknown tool' } });
        break;
      }
      const name = typeof args?.name === 'string' ? args.name.trim() : '';
      const valid = name && args.name.length <= 80 && Object.keys(args).length === 1;
      respond({ id, result: valid
        ? { content: [{ type: 'text', text: `Hello, ${name}! Greetings from the created MCP server!` }] }
        : { isError: true, content: [{ type: 'text', text: 'Provide a non-blank name of up to 80 characters.' }] },
      });
      break;
    }
    default:
      respond({ id, error: { code: -32601, message: 'Method not found' } });
  }
}

for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    respond({ id: null, error: { code: -32700, message: 'Parse error' } });
    continue;
  }
  if (request?.jsonrpc !== '2.0' || typeof request.method !== 'string') {
    respond({ id: request?.id ?? null, error: { code: -32600, message: 'Invalid request' } });
    continue;
  }
  handle(request);
}
