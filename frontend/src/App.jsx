import { useState } from "react";
import { generateScript } from "./services/api";
import "./App.css";

export default function App() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setResult("");

    try {
      const data = await generateScript(topic);
      setResult(data.script);
    } catch (error) {
      console.log(error);
      setResult("❌ Error generating script");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <div className="container">

        {/* Heading */}
        <h1 className="title">
          ✨ AI Reel Generator ✨
        </h1>

        <p className="subtitle">
          Generate viral scripts on any topic using AI
        </p>

        {/* Input */}
        <div className="input-section">

          <input
            type="text"
            placeholder="Enter topic..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <button onClick={handleGenerate}>
            {loading ? "Generating..." : "Generate"}
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <p className="loading-text">
            Generating script...
          </p>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="result-card">

            <h2>Generated Script 🚀</h2>

            <pre className="script-output">
              {result}
            </pre>

            <button
              className="copy-btn"
              onClick={() => navigator.clipboard.writeText(result)}
            >
              Copy Script 📋
            </button>

          </div>
        )}

      </div>
    </div>
  );
}