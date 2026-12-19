import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { dirname, resolve } from 'node:path';

const npmCli = resolve(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const children = [
  spawn(process.execPath, [npmCli, 'run', 'dev:backend'], { stdio: 'inherit' }),
  spawn(process.execPath, [npmCli, 'run', 'dev:frontend'], { stdio: 'inherit' }),
];
const stop = () => children.forEach((child) => child.kill());
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
for (const child of children) child.on('exit', (code) => { if (code && code !== 0) process.exitCode = code; stop(); });
await Promise.all(children.map((child) => once(child, 'exit').catch(() => {})));
