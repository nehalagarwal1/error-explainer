import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { FaChartPie, FaExclamationTriangle, FaPlus, FaSpinner } from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext";

function TeacherDashboard() {
  const [analytics, setAnalytics] = useState([]);
  const [missing, setMissing] = useState([]);
  const [newError, setNewError] = useState({pattern:"", language:"Python", explanation:"", hint:"", example:""});
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const { themeStyles } = useTheme();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res1 = await axios.get("http://127.0.0.1:8000/analytics");
      setAnalytics(res1.data.common_errors);
      const res2 = await axios.get("http://127.0.0.1:8000/missing_errors");
      setMissing(res2.data.missing_errors);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddError = async () => {
    if (!newError.pattern || !newError.explanation) return;
    setAdding(true);
    try {
      await axios.post("http://127.0.0.1:8000/add_error", newError);
      setNewError({pattern:"", language:"Python", explanation:"", hint:"", example:""});
      fetchData();
    } catch (error) {
      console.error("Error adding error:", error);
    }
    setAdding(false);
  };

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className={`text-4xl font-bold ${themeStyles.textPrimary} mb-2`}>Teacher Dashboard</h2>
        <p className={themeStyles.textSecondary}>Monitor error patterns and manage error explanations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className={`${themeStyles.card} p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:shadow-2xl ${themeStyles.cardBorder}`}>
          <div className="flex items-center mb-6">
            <FaChartPie className={`${themeStyles.accent} text-2xl mr-3`} />
            <h3 className={`text-2xl font-bold ${themeStyles.textPrimary}`}>Top Errors</h3>
          </div>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <FaSpinner className="animate-spin text-purple-400 text-3xl" />
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analytics}
                    dataKey="count"
                    nameKey="pattern"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {analytics.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: themeStyles.tooltip.split(' ')[0].replace('bg-', ''),
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                      color: '#f3f4f6'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {analytics.map((entry, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className={`text-sm ${themeStyles.textSecondary}`}>
                      {entry.pattern}: {entry.count} ({((entry.count / analytics.reduce((sum, item) => sum + item.count, 0)) * 100).toFixed(0)}%)
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className={`${themeStyles.card} p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:shadow-2xl ${themeStyles.cardBorder}`}>
          <div className="flex items-center mb-6">
            <FaExclamationTriangle className="text-orange-400 text-2xl mr-3" />
            <h3 className={`text-2xl font-bold ${themeStyles.textPrimary}`}>Missing Errors</h3>
          </div>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <FaSpinner className="animate-spin text-orange-400 text-3xl" />
            </div>
          ) : missing.length === 0 ? (
            <div className="text-center py-16">
              <FaExclamationTriangle className={`${themeStyles.success} text-6xl mx-auto mb-4`} />
              <p className={`${themeStyles.textSecondary} text-lg`}>No missing errors! 🎉</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {missing.map((e, i) => (
                <li key={i} className={`flex items-center p-4 ${themeStyles.warning} rounded-lg`}>
                  <FaExclamationTriangle className="text-orange-400 mr-3 flex-shrink-0" />
                  <span className={`${themeStyles.textPrimary}`}>{e}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={`${themeStyles.card} p-8 rounded-2xl shadow-xl transform transition-all duration-300 hover:shadow-2xl ${themeStyles.cardBorder}`}>
        <div className="flex items-center mb-6">
          <FaPlus className={`${themeStyles.success} text-2xl mr-3`} />
          <h3 className={`text-2xl font-bold ${themeStyles.textPrimary}`}>Add New Error</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input
              placeholder="Error Pattern"
              value={newError.pattern}
              onChange={e=>setNewError({...newError, pattern:e.target.value})}
              className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300`}
            />
            <input
              placeholder="Language"
              value={newError.language}
              onChange={e=>setNewError({...newError, language:e.target.value})}
              className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300`}
            />
            <input
              placeholder="Explanation"
              value={newError.explanation}
              onChange={e=>setNewError({...newError, explanation:e.target.value})}
              className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300`}
            />
          </div>
          <div className="space-y-4">
            <input
              placeholder="Hint"
              value={newError.hint}
              onChange={e=>setNewError({...newError, hint:e.target.value})}
              className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300`}
            />
            <textarea
              placeholder="Example Code"
              rows="4"
              value={newError.example}
              onChange={e=>setNewError({...newError, example:e.target.value})}
              className={`w-full p-4 rounded-xl border-2 ${themeStyles.input} transition-all duration-300 resize-none`}
            />
          </div>
        </div>
        <button
          onClick={handleAddError}
          disabled={!newError.pattern || !newError.explanation || adding}
          className={`w-full mt-6 py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform ${
            !newError.pattern || !newError.explanation || adding
              ? themeStyles.buttonSecondary + " cursor-not-allowed"
              : themeStyles.buttonPrimary + " hover:scale-105 shadow-lg hover:shadow-xl"
          } flex items-center justify-center space-x-2`}
        >
          {adding ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Adding...</span>
            </>
          ) : (
            <>
              <FaPlus />
              <span>Add Error</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default TeacherDashboard;
