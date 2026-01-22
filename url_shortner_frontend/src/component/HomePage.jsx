import { useState } from "react";
import backgroundImage from '../image/image3.jpg'

const HomePage = () => {
    const [url, setUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setShortUrl("");
        setLoading(true);
        setCopied(false);

        const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;

        try {
            const res = await fetch("http://localhost:8080/shorten", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ originalUrl: normalizedUrl }),
            });

            if (!res.ok) {
                throw new Error("Failed to shorten URL");
            }
            const data = await res.json();
            setShortUrl(`http://localhost:8080/${data.shortCode}`);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div 
            className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

            <div className="relative z-10 p-8 rounded-2xl shadow-2xl w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all duration-300 hover:shadow-blue-500/20">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold mb-3 tracking-tight bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                        URL Shortener
                    </h1>
                    <p className="text-gray-200 text-lg font-light">
                        Paste your long URL below to shorten it instantly.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="https://example.com/very/long/url..."
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                            className="w-full pl-10 pr-4 py-4 bg-white/90 border-0 text-gray-900 rounded-xl focus:ring-4 focus:ring-blue-500/50 placeholder-gray-500 transition duration-200 outline-none shadow-inner"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 px-4 rounded-xl font-bold text-white text-lg tracking-wide transition-all duration-300 transform hover:-translate-y-1 ${
                            loading 
                            ? "bg-gray-500 cursor-not-allowed" 
                            : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg hover:shadow-blue-500/50"
                        }`}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Shortening...   
                            </span>
                        ) : "Shorten URL"}
                    </button>
                </form>

                {shortUrl && (
                    <div className="mt-8 p-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg transform transition-all duration-500">
                        <div className="bg-white p-4 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase font-bold mb-2 tracking-wider">Your Shortened Link</p>
                            <div className="flex items-center justify-between gap-2">
                                <a
                                    href={shortUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-600 font-bold text-lg truncate hover:text-blue-700 transition-colors"
                                >
                                    {shortUrl}
                                </a>
                                <button
                                    onClick={handleCopy}
                                    className={`p-2.5 rounded-lg transition-all duration-200 flex-shrink-0 border ${
                                        copied 
                                        ? "bg-green-50 border-red-200 text-blue-900" 
                                        : "bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-600"
                                    }`}
                                    title={copied ? "Copied!" : "Copy to clipboard"}
                                >
                                    {copied ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fil="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 text-red-200 rounded-xl text-center backdrop-blur-sm animate-pulse">
                        <span className="font-bold block mb-1">Error</span>
                        {error}
                    </div>
                )}
            </div>
            
            <footer className="absolute bottom-6 text-white/50 text-sm font-light">
                © {new Date().getFullYear()} SILVER URL Shortener • Simple & Fast
            </footer>
        </div>
    );
}

export default HomePage;