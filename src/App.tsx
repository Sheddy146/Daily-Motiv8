import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Home from "./Components/Header/Home";
import About from "./Components/Header/About";
import Login from "./Components/Header/Login";

interface QuoteResponse {
  content: string;
  author: string;
}

function App() {
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchQuote = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      // ✅ Secure & CORS-safe API endpoint
      const res = await fetch("https://api.allorigins.win/raw?url=https://api.quotable.io/random");
      if (!res.ok) throw new Error("Network response was not ok");

      // ✅ Properly parse JSON from fetch
      const data = await res.json();

      setQuote({
        content: data.content,
        author: data.author || "Unknown",
      });
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Oops! Couldn’t fetch your motivational quote.");
      setQuote(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-6 bg-blue-700 bg-opacity-60 backdrop-blur-md shadow-lg">
        <h1 className="text-3xl font-bold tracking-wide">
          <span className="text-yellow-300">Daily</span> Motiv8
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <Home />
          <About />
          <Login />
        </nav>
      </header>

      {/* Main Section */}
      <main className="flex flex-col items-center justify-center flex-grow text-center px-4">
        <h2 className="text-5xl font-bold mb-4 drop-shadow-lg animate-pulse">
          Welcome to Your Daily Motivation
        </h2>
        <p className="max-w-xl text-lg opacity-90 mb-6">
          Stay inspired every day. Click below to get a new quote!
        </p>

        <motion.div
          key={quote?.content || "loading"}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80 }}
          className="bg-white text-blue-900 font-semibold rounded-2xl px-6 py-4 shadow-lg max-w-xl"
        >
          {loading ? (
            "Loading..."
          ) : error ? (
            error
          ) : quote ? (
            <>
              “{quote.content}”
              <p className="text-sm mt-2 text-right">— {quote.author}</p>
            </>
          ) : null}
        </motion.div>

        <button
          onClick={fetchQuote}
          disabled={loading}
          className="mt-8 px-8 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-full hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:scale-105 disabled:opacity-70"
        >
          {loading ? "Fetching..." : "Get Today’s Quote ✨"}
        </button>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 py-4 text-center text-sm opacity-80">
        © {new Date().getFullYear()} Sheddy De Coder. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
