import fs from 'fs';
import path from 'path';

function backupReport() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-'); // e.g., 2025-01-09T12-34-56
  const reportDir = path.resolve('playwright-report');
  const date = new Date().toISOString().split('T')[0]; // e.g., 2025-01-09
  const backupDir = path.resolve(`report-backups/${date}/playwright-report-${timestamp}`);

  if (fs.existsSync(reportDir)) {
    fs.mkdirSync(path.dirname(backupDir), { recursive: true });
    fs.renameSync(reportDir, backupDir);
    console.log(`✅ Backup successful: ${backupDir}`);
  } else {
    console.warn('⚠️ No report found to back up.');
  }
}

backupReport();
