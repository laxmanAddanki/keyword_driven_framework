import * as fs from 'fs';
import * as path from 'path';

const logDir = 'logs';

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logFile = path.join(
  logDir,
  `test_${new Date().toISOString().split('T')[0]}.log`
);

export function log(message: string) {
  const timestamp = new Date().toISOString();
  const finalMessage = `[${timestamp}] ${message}\n`;

  console.log(message);

  fs.appendFileSync(logFile, finalMessage);
}