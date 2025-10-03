# Caching Proxy

A small Node.js caching proxy that fetches from an origin server and caches responses in Redis. Practice project from roadmap.sh:
https://roadmap.sh/projects/caching-server

## Features
- Simple HTTP proxy that forwards requests to an origin
- Caches JSON responses in Redis
- CLI flags and environment variable support

## Requirements
- Node.js (v18+ recommended)
- Redis running and accessible

## Install & build (local)
1. Install dependencies:
```bash
npm install
```

2. Build TypeScript:
```bash
npm run build
```

## Run (development)
Run without building using the dev script (auto-reloads):
```bash
npm run dev -- --origin http://example.com --port 3000
```

## Run (production / global command)
1. Build and link the package globally (creates `caching-proxy` command):
```bash
npm run build
npm link
```

2. Start using the global command:
```bash
caching-proxy --origin http://example.com --port 3000
```

You can also run the compiled file directly:
```bash
node dist/index.js --origin http://example.com --port 3000
```

## Configuration
- CLI flags:
  - `--origin` (required) — origin base URL (e.g. `http://example.com`)
  - `--port` — port to listen on (default: 8080)

## Behavior notes
- Cached values are stored as JSON strings. The proxy returns proper JSON objects to clients (not escaped strings).
- On startup the app attempts to connect to Redis. If Redis is unreachable the process exits with an error.

## Development tips
- Keep `src/index.ts` shebang as first line (`#!/usr/bin/env node`) so the compiled `dist/index.js` is executable.
- Use `npm link` during development to test the installed binary.
