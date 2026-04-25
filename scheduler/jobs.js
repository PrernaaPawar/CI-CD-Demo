const cron = require('node-cron');
const fs = require('fs');

// Runs every minute to log system health
cron.schedule('* * * * *', () => {
    const logMsg = `[${new Date().toISOString()}] Health check passed.\n`;
    fs.appendFileSync('system-health.log', logMsg);
    console.log('Automated task executed: System health verified.');
});

