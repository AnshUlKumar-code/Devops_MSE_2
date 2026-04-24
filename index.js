const express = require('express');

const app = express();
const PORT = 8080;

// GET /health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: "OK" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});
