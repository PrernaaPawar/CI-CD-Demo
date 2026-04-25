const express = require('express');
const path = require('path');
const apiRoutes = require('./routes/api');
require('./scheduler/jobs'); // Init cron jobs

const app = express();
const PORT = process.env.PORT || 80;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`Server running dynamically on port ${PORT}`);
});

