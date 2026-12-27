/**
 * Build & sync the self-contained, marketplace-compliant Agent Relay plugin
 * into ~/.gemini/config/plugins/agent-relay/
 * Zero runtime node_modules required inside the installed plugin directory.
 */

import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = path.resolve(__dirname, '..');
const PLUGIN_DIR = process.argv[2] ? path.resolve(process.argv[2]) : path.join(os.homedir(), '.gemini', 'config', 'plugins', 'agent-relay');

async function copyFile(relSrc, relDst = relSrc) {
  const from = path.join(SRC_ROOT, relSrc);
  const to = path.join(PLUGIN_DIR, relDst);
  await fsp.mkdir(path.dirname(to), { recursive: true });
  await fsp.copyFile(from, to);
}

async function sync() {
  await fsp.mkdir(PLUGIN_DIR, { recursive: true });

  const files = [
    'plugin.json',
    'mcp_config.json',
    'package.json',
    'assets/dashboard.png',
    'LICENSE',
    'README.md',
    'docs/USER_MANUAL.md',
    'assets/logo.svg',
    'bin/relay.mjs',
    'bin/mcp_server.mjs',
    'src/schema.mjs',
    'src/engines.mjs',
    'src/router.mjs',
    'src/gatekeeper.mjs',
    'src/runner.mjs',
    'ui/dist/dashboard.html',
    'skills/relay-planner/SKILL.md',
  ];

  for (const f of files) {
    await copyFile(f);
  }

  console.log('Synced Agent Relay to', PLUGIN_DIR);
}

sync().catch((err) => {
  console.error(err);
  process.exit(1);
});
