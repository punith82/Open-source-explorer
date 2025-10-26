import { Search, ChevronDown, Code, Clock, Star } from "lucide-react";

// Common languages for filtering (can be expanded later)
const LANGUAGES = [
  "All Languages",
  "JavaScript",
  "Python",
  "Java",
  "TypeScript",
  "Go",
  "C++",
  "Ruby",
];

// Options for sorting
const SORT_OPTIONS = [
  { value: "stars", label: "Stars (Default)", icon: Star },
  { value: "updated", label: "Last Updated", icon: Clock },
];

const FilterSortBar = ({
  searchQuery,
  setSearchQuery,
  currentLanguage,
  setCurrentLanguage,
  currentSort,
  setCurrentSort,
}) => {
  // Custom styled select box
  const SelectBox = ({
    options,
    currentValue,
    onChange,
    label,
    icon: Icon,
  }) => (
    <div className="relative w-full md:w-auto">
      <label className="text-xs font-medium text-gray-400 block mb-1">
        {label}
      </label>
      <div className="relative">
        <select
          value={currentValue}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none p-3 pr-10 rounded-lg border border-gray-700 bg-gray-700 text-white w-full shadow-md cursor-pointer 
                     focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-150"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {/* Dropdown chevron icon */}
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="mb-10 p-5 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-bold mb-4 text-blue-300">
        Repository Controls
      </h2>

      <div className="flex flex-col md:flex-row flex-wrap gap-5 items-end">
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <label className="text-xs font-medium text-gray-400 block mb-1">
            Search Keywords
          </label>
          <input
            type="text"
            placeholder="Search by name or description..."
            className="p-3 pl-10 rounded-lg border border-gray-700 bg-gray-700 text-white w-full focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-150 shadow-md"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 mt-2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>

        {/* Language Filter */}
        <SelectBox
          label="Filter by Language"
          currentValue={currentLanguage}
          onChange={setCurrentLanguage}
          options={LANGUAGES.map((lang) => ({
            value: lang === "All Languages" ? "" : lang, // GitHub API uses '' for no language filter
            label: lang,
          }))}
          icon={Code}
        />

        {/* Sort By */}
        <SelectBox
          label="Sort Results By"
          currentValue={currentSort}
          onChange={setCurrentSort}
          options={SORT_OPTIONS}
          icon={Star}
        />
      </div>
    </div>
  );
};

export default FilterSortBar;
