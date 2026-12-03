// SPDX-License-Identifier: MIT
/** A packaged installation runs its fixed MCP entry with the bundled Node runtime. */
export function mcpConfig(format, args, packagedExecutable) {
  const command = packagedExecutable || 'node';
  const env = packagedExecutable ? { ELECTRON_RUN_AS_NODE: '1' } : undefined;
  if (format === 'codex') {
    const settings = [
      '[mcp_servers.glove]',
      'command = ' + JSON.stringify(command),
      'args = ' + JSON.stringify(args),
    ];
    if (env) settings.push('[mcp_servers.glove.env]', 'ELECTRON_RUN_AS_NODE = "1"');
    return settings.join('\n') + '\n';
  }
  return JSON.stringify({ mcpServers: { glove: { command, args, env } } }, null, 2);
}
