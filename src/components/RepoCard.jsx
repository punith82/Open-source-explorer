import { Star, Code, AlertTriangle, GitBranch, Bookmark } from "lucide-react";
import { Link } from "react-router-dom"; // New Import

const RepoCard = ({ repo }) => {
  // Construct the URL path for the detail page using the repo's full_name
  const detailPath = `/repo/${repo.full_name}`;

  return (
    <Link
      to={detailPath}
      className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:bg-gray-700 transition duration-300 transform hover:-translate-y-1 border border-gray-700 flex flex-col justify-between cursor-pointer group"
    >
      <div className="flex-1">
        <h2
          className="text-xl font-bold text-blue-400 mb-2 truncate group-hover:text-blue-300 transition duration-150"
          title={repo.full_name}
        >
          {repo.full_name}
        </h2>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {repo.description || "No description provided."}
        </p>
      </div>

      <div className="flex flex-wrap gap-4 text-sm mt-4 border-t border-gray-700 pt-4">
        {/* Stars Count */}
        <div className="flex items-center text-yellow-400">
          <Star className="w-4 h-4 mr-1 fill-yellow-400 stroke-none" />
          <span className="font-semibold">
            {repo.stargazers_count.toLocaleString()}
          </span>
        </div>

        {/* Language */}
        {repo.language && (
          <div className="flex items-center text-purple-400">
            <Code className="w-4 h-4 mr-1" />
            <span>{repo.language}</span>
          </div>
        )}

        {/* Forks Count */}
        <div className="flex items-center text-green-400">
          <GitBranch className="w-4 h-4 mr-1" />
          <span>{repo.forks_count.toLocaleString()}</span>
        </div>

        {/* Open Issues Count */}
        <div className="flex items-center text-red-400">
          <AlertTriangle className="w-4 h-4 mr-1" />
          <span>{repo.open_issues_count.toLocaleString()} Issues</span>
        </div>
      </div>
    </Link>
  );
};

export default RepoCard;
