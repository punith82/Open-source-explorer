import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { getNote, saveNote, toggleBookmark } from "../utils/firestoreUtils";
import useDebounce from "../hooks/useDebounce";

// Assume you have created this simple hook (details below)
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setStoredValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(value) : value;
      setValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };
  return [value, setStoredValue];
};

const PrivateWorkSpace = ({ repoId, repo }) => {
  const { userId } = useAuth();
  const [note, setNote] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [status, setStatus] = useState(""); // 'Saving...', 'Note Saved!', ''

  const debouncedNote = useDebounce(note, 1000);

  // --- 1. Fetch Initial Data (Note & Bookmark State) ---
  useEffect(() => {
    if (userId) {
      // Fetch Note
      const fetchNote = async () => {
        const savedNote = await getNote(userId, repoId);
        setNote(savedNote || "");
      };
      fetchNote();

      // Check Bookmark Status (Can be optimized to fetch once in parent, but this is simple)
      const checkBookmark = async () => {
        const bookmarks = await getNote(userId, "bookmarks"); // Assuming getNote can fetch any Firestore doc
        setIsBookmarked(!!bookmarks && !!bookmarks[repoId]);
      };
      checkBookmark();

      // Cleanup status message after 3 seconds
      if (status === "Note Saved!") {
        const timer = setTimeout(() => setStatus(""), 3000);
        return () => clearTimeout(timer);
      }
    } else {
      setNote("Log in to save private notes and bookmarks.");
      setIsBookmarked(false);
    }
  }, [userId, repoId, status]);

  // --- 2. Auto-Save Logic using Debounce ---
  useEffect(() => {
    if (
      userId &&
      debouncedNote !== "Log in to save private notes and bookmarks."
    ) {
      setStatus("Saving...");
      saveNote(userId, repoId, debouncedNote)
        .then(() => setStatus("Note Saved!"))
        .catch(() => setStatus("Save Failed!"));
    }
  }, [debouncedNote, userId, repoId]);

  // --- 3. Bookmark Toggle Handler ---
  const handleBookmarkToggle = async () => {
    if (!userId) {
      alert("Please log in to save bookmarks!");
      return;
    }

    await toggleBookmark(userId, repoId, {
      id: repo.id,
      owner: repo.owner.login,
      name: repo.name,
      description: repo.description,
      stargazers_count: repo.stargazers_count,
      language: repo.language,
    });

    setIsBookmarked(!isBookmarked);
  };

  const bookmarkIconColor = isBookmarked
    ? "text-yellow-500"
    : "text-gray-400 hover:text-yellow-400";
  const isReadOnly = !userId;

  return (
    <div className="bg-white p-6 shadow-xl rounded-lg border-2 border-dashed border-gray-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        Your Private Workspace
      </h2>

      {/* Bookmark Section */}
      <div className="flex justify-between items-center mb-4 pb-4 border-b">
        <span className="text-lg font-medium text-indigo-600">
          Bookmark this repository
        </span>
        <button
          onClick={handleBookmarkToggle}
          className="focus:outline-none"
          aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
          disabled={isReadOnly}
        >
          <svg
            className={`w-8 h-8 ${bookmarkIconColor}`}
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.32L22 9.27l-5 4.87 1.18 6.88L12 17.25l-6.18 4.77L7 14.14l-5-4.87 6.91-1.03L12 2z" />
          </svg>
        </button>
      </div>

      {/* Note-Taking Section */}
      <h3 className="text-lg font-medium text-gray-700 mb-2">Private Notes</h3>
      <textarea
        className={`w-full h-40 p-3 border rounded-lg resize-none ${
          isReadOnly
            ? "bg-gray-100 cursor-not-allowed"
            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
        }`}
        placeholder={
          isReadOnly
            ? "Log in to start taking notes..."
            : "Start typing your private notes here..."
        }
        value={note}
        onChange={(e) => setNote(e.target.value)}
        readOnly={isReadOnly}
      />
      <p
        className={`text-sm mt-2 font-medium ${
          status.includes("Saved")
            ? "text-green-600"
            : status.includes("Failed")
            ? "text-red-600"
            : "text-gray-500"
        }`}
      >
        {userId ? status : ""}
      </p>
    </div>
  );
};

export default PrivateWorkSpace;
