import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import PrivateWorkSpace from "./PrivateWorkSpace";
import ContributorBarChart from "./ContributorBarChart"; // New Import
import IssueDoughnutChart from "./IssueDoughNut"; // New Import

const RepoDetail = () => {
  const { owner, name } = useParams();
  const [repo, setRepo] = useState(null);
  const [contributors, setContributors] = useState(null);
  const [issues, setIssues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // 1. Fetch Main Repo Data
        const repoRes = await axios.get(
          `https://api.github.com/repos/${owner}/${name}`
        );
        setRepo(repoRes.data);

        // 2. Fetch Contributors Data (Top 10)
        const contributorsRes = await axios.get(
          `https://api.github.com/repos/${owner}/${name}/contributors?per_page=10`
        );
        setContributors(contributorsRes.data);

        // 3. Fetch Issues Data (Open & Closed)
        const openIssues = repoRes.data.open_issues_count;
        // GitHub Search API is a reliable way to get total closed issues
        const closedRes = await axios.get(
          `https://api.github.com/search/issues?q=repo:${owner}/${name}+is:issue+is:closed`
        );
        const closedIssues = closedRes.data.total_count;

        setIssues({ open: openIssues, closed: closedIssues });
      } catch (err) {
        console.error("Error fetching repository data:", err);
        setError(
          "Failed to load repository details. It might be a private or non-existent repo."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [owner, name]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
        <p className="ml-4 text-xl text-gray-700">Loading repo data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600 bg-red-100 border border-red-400 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  // --- Chart Data Preparation (Required for Step 8) ---

  // Contributors Chart Data
  const contributorLabels = contributors?.map((c) => c.login) || [];
  const contributorData = contributors?.map((c) => c.contributions) || [];
  const contributorChartData = {
    labels: contributorLabels,
    datasets: [
      {
        label: "Contributions",
        data: contributorData,
        backgroundColor: "rgba(79, 70, 229, 0.6)", // Indigo-600
      },
    ],
  };

  // Issues Chart Data
  const issueChartData = {
    labels: ["Open Issues", "Closed Issues"],
    datasets: [
      {
        data: [issues.open, issues.closed],
        backgroundColor: ["#F59E0B", "#10B981"], // Amber-500 and Emerald-500
        hoverBackgroundColor: ["#D97706", "#059669"],
      },
    ],
  };

  return (
    <div className="container mx-auto p-4 pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content & Charts (2/3 width on large screens) */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow-xl rounded-lg p-6 mb-8 border-t-4 border-indigo-500">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              {repo.name}
            </h1>
            <p className="text-xl text-indigo-600 mb-4">
              by {repo.owner.login}
            </p>
            <p className="text-gray-700 mb-6">{repo.description}</p>

            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <span className="flex items-center text-yellow-600 font-bold">
                ⭐ {repo.stargazers_count.toLocaleString()} Stars
              </span>
              <span className="flex items-center text-red-600 font-bold">
                ⚠️ {repo.open_issues_count.toLocaleString()} Open Issues
              </span>
              {repo.language && (
                <span className="px-3 py-1 bg-gray-200 text-gray-700 text-sm font-medium rounded-full">
                  {repo.language}
                </span>
              )}
            </div>
          </div>

          {/* Charts Section */}
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
            Analytics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ContributorBarChart chartData={contributorChartData} />
            <IssueDoughnutChart chartData={issueChartData} />
          </div>
        </div>

        {/* Private Workspace (1/3 width on large screens) */}
        <div className="lg:col-span-1">
          <PrivateWorkSpace repoId={`${owner}-${name}`} repo={repo} />
        </div>
      </div>
    </div>
  );
};

export default RepoDetail;
