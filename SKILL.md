---
name: open-intranet-tunnel
description: Open and support intranet tunneling for Vite dev servers. Use when users say "打开内网穿透", "支持内网穿透", or report that localhost works but 127.0.0.1/LAN IP/domain access fails (including "host is not allowed" errors).
---

# Vite Intranet Access Fix

## Goal

Make Vite dev server reachable via:
- `localhost`
- `127.0.0.1`
- LAN IP (for example `192.168.x.x`)
- domain/reverse proxy host

## Workflow

1. Confirm project uses Vite.
2. Ensure `vite.config.js` exists at project root.
3. Set `server.host` to `0.0.0.0`.
4. Set `server.allowedHosts` to `true` when user asks to allow all domains.
5. Restart dev server.
6. Verify access from localhost, IP, and mapped domain.

## Minimal Config

Use this config to allow all domains:

```js
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
```

## Common Commands

Create/update config:

```bash
cat > vite.config.js <<'EOF'
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
EOF
```

Restart:

```bash
npm run dev
```

Temporary one-off start without editing scripts:

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

## Error Mapping

- Error: `Blocked request. This host ("xxx") is not allowed.`
  - Cause: incoming Host header not in Vite allowlist.
  - Fix: set `server.allowedHosts: true` or set explicit domain list.

- Only `localhost` works, LAN IP fails:
  - Cause: server not listening on external interfaces.
  - Fix: set `server.host: "0.0.0.0"`.

## Verification Checklist

1. Open `http://localhost:5173`.
2. Open `http://127.0.0.1:5173`.
3. Open `http://<LAN-IP>:5173`.
4. Open domain URL mapped to this machine.
5. If LAN/domain still fails, check firewall and routing.

## Security Note

`allowedHosts: true` is convenient for local debugging and tunneling, but expands exposure. Prefer explicit host allowlist in shared or sensitive environments.
