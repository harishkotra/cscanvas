# ASCII CS Agent

> A local AI agent that generates ASCII visualizations for Computer Science concepts.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D14.0.0-green.svg)
![Ollama](https://img.shields.io/badge/ollama-required-orange.svg)

**ASCII CS Agent** is a locally-hosted tool that uses Large Language Models (LLMs) to visualize abstract Computer Science topics directly in your browser or terminal. It leverages [Ollama](https://ollama.com/) to run models like Gemma 3 entirely on your machine, ensuring privacy and zero querying costs.

<img width="1589" height="995" alt="screencapture-localhost-3000-2026-02-04-00_11_31" src="https://github.com/user-attachments/assets/8d73c204-a2ba-4ab2-9214-df53eae757d2" />


## 🚀 Features

-   **Multi-Stage AI Pipeline**: Uses a robust Normalize -> Classify -> Plan -> Generate workflow to ensure high-quality outputs.
-   **Local & Private**: Powered by Ollama. No API keys sent to third-party clouds.
-   **Structured Planning**: The agent "thinks" about the layout before "drawing" it, resulting in cleaner diagrams.
-   **Heuristic Validation**: Automatically rejects and retries malformed outputs.
-   **Retro Terminal UI**: A beautiful, dark-mode web interface for interacting with the agent.
-   **CLI Support**: Run visualizations directly from your command line.

## 🛠️ Prerequisites

1.  **Node.js**: Version 18 or higher recommended.
2.  **Ollama**: You must have [Ollama](https://ollama.com/) installed and running.
3.  **Models**: Pull the model you intend to use (default is `gemma3:4b`, but `llama3` or others work too).
    ```bash
    ollama pull gemma3:4b
    ```

## 📦 Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/harishkotra/cscanvas.git
    cd cscanvas
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## 🏃 Usage

### 1. Start the Server (Web UI)

Start the Express server:

```bash
npm start
```

Open your browser to `http://localhost:3000`. You will see the terminal interface.
Select your model from the dropdown (if Ollama is running) and type a query like:
-   *"Draw a binary search tree"*
-   *"Visualize a linked list insertion"*
-   *"Show me the OSI model layers"*

### 2. CLI Mode

You can also run the agent directly in your terminal for quick tests:

```bash
node runner.js "Show me a stack data structure"
```

## 🏗️ Architecture

The project is structured as follows:

-   `server.js`: The Express backend handling API requests.
-   `runner.js`: The main orchestration logic (The "Brain").
-   `agents/`: Individual agent logic.
    -   `normalizer.js`: Cleans user input.
    -   `index.js`: Contains `classify`, `plan`, and `generate` functions.
-   `prompts/`: System prompts for each stage of the pipeline.
-   `validators/`: Logic to ensure output quality.
-   `ui/`: The frontend static files.
-   `config/`: Configuration for ports, model names, and generation parameters.

## 💡 Building With It (Extension Ideas)

Here are a few ways you can extend this project:

1.  **VS Code Extension**: Wrap the CLI in a VS Code extension to allow developers to highlight code and "Ask for a diagram" to be inserted into comments.
2.  **Documentation Generator**: Integrate this into a documentation pipeline (like Docusaurus) to auto-generate simple ASCII diagrams from text descriptions during build time.
3.  **Mermaid.js Support**: Modify the `generator` agent to output Mermaid.js syntax instead of raw ASCII. This would allow for high-fidelity, renderable SVG diagrams in modern markdown viewers.
4.  **Interactive Tutors**: Build a "Guess the Data Structure" game where the AI draws a structure and the user has to guess what it is.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
