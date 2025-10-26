import React from "react";

const languages = [
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "Go",
  "TypeScript",
  "Ruby",
  "PHP",
  "Swift",
  "C#",
];

const SortAndFilter = ({
  onSortChange,
  onLanguageChange,
  currentSort,
  currentLanguage,
}) => {
  return (
    <div className="flex space-x-4 w-full md:w-auto">
      {/* Sort Dropdown */}
      <select
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value)}
        className="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
      >
        <option value="stars">Sort by Stars</option>
        <option value="updated">Sort by Last Updated</option>
      </select>

      {/* Language Filter Dropdown */}
      <select
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
      >
        <option value="">Filter by Language (All)</option>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortAndFilter;
