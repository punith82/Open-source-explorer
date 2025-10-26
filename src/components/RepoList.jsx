import RepoCard from "./RepoCard";

const RepoList = ({ repos }) => {
  if (repos.length === 0) {
    return (
      <p className="text-center text-gray-500 text-xl mt-12">
        No repositories found matching the current criteria.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
};

export default RepoList;
