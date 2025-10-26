import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from "axios";
import RepoList from "./components/RepoList";
import RepoDetail from "./components/RepoDetail";
import SearchBar from "./components/SearchBar";
import SortAndFilter from "./components/SortandFilter";
import Header from "./components/Header"; // NEW IMPORT
import { AuthProvider } from "./context/AuthContext"; // Provider for Firebase

const App = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("stars"); // default sort
  const [language, setLanguage] = useState(""); // default filter

  const fetchTrendingRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      // Calculate date for the last month (common trending hack)
      const date = new Date();
      date.setMonth(date.getMonth() - 1);
      const lastMonth = date.toISOString().split("T")[0];

      // GitHub Search API endpoint for popular/trending repos
      const endpoint = "https://api.github.com/search/repositories";
      const q = `stars:>1000 created:>${lastMonth} ${query}`;
      const sortParam = `${sort}-desc`;

      const response = await axios.get(endpoint, {
        params: {
          q: q,
          sort: sortParam,
          per_page: 50,
        },
      });
      setRepos(response.data.items);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(
        "Failed to fetch repositories. Check your network or GitHub API limits."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrendingRepos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, sort]); // Refetch when query or sort changes

  // Filtering by language (done locally for simplicity)
  const filteredRepos = repos.filter((repo) => {
    return language ? repo.language === language : true;
  });

  return (
    <AuthProvider>
      <Router>
        <Header /> {/* INTEGRATED HEADER */}
        <main className="container mx-auto p-4">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-6">
                    <SearchBar onSearch={setQuery} />
                    <SortAndFilter
                      onSortChange={setSort}
                      onLanguageChange={setLanguage}
                      currentSort={sort}
                      currentLanguage={language}
                    />
                  </div>

                  {loading && (
                    <div className="text-center p-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 inline-block"></div>
                      <p className="mt-2 text-gray-600">Searching GitHub...</p>
                    </div>
                  )}

                  {error && (
                    <div className="text-center p-8 text-red-600 bg-red-100 rounded-lg">
                      {error}
                    </div>
                  )}

                  {!loading && !error && <RepoList repos={filteredRepos} />}
                </>
              }
            />
            <Route path="/repo/:owner/:name" element={<RepoDetail />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
};

export default App;
