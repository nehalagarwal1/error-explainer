import React, { useState } from "react";
import { FaSearch, FaSpinner, FaLightbulb, FaCode } from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext";
import axios from "axios";

function StudentView() {
  const [error, setError] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const { themeStyles } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!error) return;
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/explain", { error });
      setResponse(res.data);
    } catch {
      setResponse({ explanation: "Server error.", hint: "Please try again later." });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className={`text-4xl font-bold ${themeStyles.textPrimary} mb-2`}>Explain Your Error</h2>
        <p className={themeStyles.textSecondary}>Paste your error message and get instant explanations</p>
      </div>

      <form onSubmit={handleSubmit} className={`${themeStyles.card} p-8 rounded-2xl shadow-xl mb-8 transform transition-all duration-300 hover:shadow-2xl ${themeStyles.cardBorder}`}>
        <div className="mb-6">
          <label className={`block text-sm font-medium ${themeStyles.textPrimary} mb-2 flex items-center`}>
            <FaCode className={`mr-2 ${themeStyles.accent}`} />
            Error Message
          </label>
          <textarea
            rows="6"
            placeholder="Paste your compiler/runtime error here..."
            value={error}
            onChange={(e) => setError(e.target.value)}
            className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300 resize-none`}
          />
        </div>
        <button
          type="submit"
          disabled={!error || loading}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform ${
            !error || loading
              ? themeStyles.buttonSecondary + " cursor-not-allowed"
              : themeStyles.buttonPrimary + " hover:scale-105 shadow-lg hover:shadow-xl"
          } flex items-center justify-center space-x-2`}
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <FaSearch />
              <span>Explain Error</span>
            </>
          )}
        </button>
      </form>

      {response && (
        <div className={`${themeStyles.card} p-8 rounded-2xl shadow-xl animate-fade-in ${themeStyles.cardBorder}`}>
          {response.corrected && (
            <div className={`${themeStyles.warning} p-4 mb-6 rounded-r-lg`}>
              <p className="font-medium">Did you mean: <span className="font-bold">{response.error_type}</span>?</p>
            </div>
          )}

          <div className="space-y-6">
            <div className="flex items-start space-x-3">
              <FaLightbulb className={`${themeStyles.success} mt-1 flex-shrink-0`} />
              <div>
                <h3 className={`font-semibold ${themeStyles.textPrimary} mb-2`}>Explanation</h3>
                <p className={`${themeStyles.textSecondary} leading-relaxed`}>{response.explanation}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <FaSearch className={`${themeStyles.success} mt-1 flex-shrink-0`} />
              <div>
                <h3 className={`font-semibold ${themeStyles.textPrimary} mb-2`}>Hint</h3>
                <p className={`${themeStyles.textSecondary} leading-relaxed`}>{response.hint}</p>
              </div>
            </div>

            {response.example && (
              <div className="flex items-start space-x-3">
                <FaCode className={`${themeStyles.accent} mt-1 flex-shrink-0`} />
                <div>
                  <h3 className={`font-semibold ${themeStyles.textPrimary} mb-2`}>Example</h3>
                  <code className={`block ${themeStyles.code} rounded-lg text-sm font-mono overflow-x-auto`}>
                    {response.example}
                  </code>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentView;
