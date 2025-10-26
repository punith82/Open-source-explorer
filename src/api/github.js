import axios from "axios";

const GITHUB_API_URL = "https://api.github.com/search/repositories";
const REPO_BASE_URL = "https://api.github.com/repos";

// Helper function to get the date 30 days ago in YYYY-MM-DD format
const getDateLastMonth = () => {
  const d = new Date();
  d.setDate(d.getDate() - 30); // Go back 30 days
  return d.toISOString().split("T")[0];
};

// Function to fetch popular/trending repositories (Existing)
export const fetchTrendingRepos = async (language = "", sort = "stars") => {
  const dateLastMonth = getDateLastMonth();

  let query = `stars:>1 created:>${dateLastMonth}`;

  if (language) {
    query += ` language:${language}`;
  }

  const params = {
    q: query,
    sort: sort,
    order: "desc",
    per_page: 30,
  };

  try {
    const response = await axios.get(GITHUB_API_URL, { params });
    return response.data.items;
  } catch (error) {
    console.error("Error fetching trending repositories:", error);
    throw new Error("Failed to load repositories. Check API rate limits.");
  }
};

// NEW: Function to fetch detailed information for a single repository
export const fetchRepoDetails = async (owner, repoName) => {
  try {
    const url = `${REPO_BASE_URL}/${owner}/${repoName}`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching repo details for ${owner}/${repoName}:`,
      error
    );
    throw new Error(
      "Failed to load repository details. It may not exist or the API failed."
    );
  }
};

// NEW: Function to fetch top contributors for a single repository
export const fetchRepoContributors = async (owner, repoName) => {
  try {
    const url = `${REPO_BASE_URL}/${owner}/${repoName}/contributors`;
    // Limit to top 10 contributors for a clean chart
    const response = await axios.get(url, { params: { per_page: 10 } });
    return response.data;
  } catch (error) {
    console.error(
      `Error fetching contributors for ${owner}/${repoName}:`,
      error
    );
    // Return an empty array if this fails (it's not critical)
    return [];
  }
};
