const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const config = require('./config');
const { runPipeline } = require('./runner');
const { listModels } = require('./ollama/client'); // We added this earlier

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('ui'));

app.get('/api/models', async (req, res) => {
    const models = await listModels();
    res.json({ models });
});

app.post('/api/visualize', async (req, res) => {
    const { query, model } = req.body;
    if (!query) return res.status(400).json({ error: "Missing query" });

    try {
        const result = await runPipeline(query, model);
        res.json(result);
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.listen(config.server.port, () => {
    console.log(`ASCII CS Agent running on http://localhost:${config.server.port}`);
});
