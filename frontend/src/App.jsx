
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [originalUrl, setOriginalUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [shortId, setShortId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            // Copy ONLY the short ID
            await navigator.clipboard.writeText(shortId);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {
            setError("Failed to copy URL");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!originalUrl) {
            setError("Please enter a URL");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setShortUrl("");
            setShortId("");
            setCopied(false);

            const response = await axios.post(
                "http://localhost:3000/api/url",
                {
                    originalUrl
                }
            );

            // Full URL
            setShortUrl(response.data.shortUrl);

            // Only short ID
            setShortId(response.data.data.shortId);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">

            <div className="card">

                <h1 className="title">
                    🔗 URL Shortener
                </h1>

                <p className="subtitle">
                    Turn long URLs into short, shareable links.
                </p>

                <form
                    className="form"
                    onSubmit={handleSubmit}
                >

                    <input
                        className="url-input"
                        type="url"
                        placeholder="https://example.com/very/long/url"
                        value={originalUrl}
                        onChange={(e) =>
                            setOriginalUrl(e.target.value)
                        }
                    />

                    <button
                        className="shorten-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Shorten"}
                    </button>

                </form>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {shortUrl && (
                    <div className="result">

                        <h3 className="result-title">
                            🎉 Your Shorted URL
                        </h3>

                        <div className="short-url-container">

                            <a
                                className="short-url"
                                href={shortUrl}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {shortId}
                            </a>

                            <button
                                type="button"
                                className={`copy-btn ${
                                    copied ? "copied" : ""
                                }`}
                                onClick={handleCopy}
                            >
                                {copied ? "✓ Copied" : "Copy"}
                            </button>

                        </div>

                    </div>
                )}

            </div>

        </div>
    );
}

export default App;

