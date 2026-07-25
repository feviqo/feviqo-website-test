const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

// Replace the env defaults in sendEmailNotification
content = content.replace(
  /const smtpPort = parseInt\(process.env.SMTP_PORT \|\| "587"\);/,
  'const smtpPort = parseInt(process.env.SMTP_PORT || "465");'
);

content = content.replace(
  /const smtpUser = process.env.SMTP_USER;/,
  'const smtpUser = process.env.SMTP_USER || "rexanmedia01@gmail.com";'
);

content = content.replace(
  /let smtpPass = process.env.SMTP_PASS;/,
  'let smtpPass = process.env.SMTP_PASS || "hnwrrcsxdypvvtkf";'
);

// Replace the env defaults in smtp-test route
content = content.replace(
  /const smtpPort = parseInt\(process.env.SMTP_PORT \|\| "587"\);/,
  'const smtpPort = parseInt(process.env.SMTP_PORT || "465");'
);

content = content.replace(
  /const smtpUser = process.env.SMTP_USER;/,
  'const smtpUser = process.env.SMTP_USER || "rexanmedia01@gmail.com";'
);

content = content.replace(
  /let smtpPass = process.env.SMTP_PASS;/,
  'let smtpPass = process.env.SMTP_PASS || "hnwrrcsxdypvvtkf";'
);

fs.writeFileSync('server.ts', content);
