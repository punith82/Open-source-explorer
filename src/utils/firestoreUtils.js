import { db } from "../context/AuthContext";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const BOOKMARK_COLLECTION = "user_bookmarks";
const NOTE_COLLECTION = "user_notes";

/**
 * Fetches a private note for a specific repository.
 * @param {string} userId - The unique Firebase user ID.
 * @param {string} repoId - The unique repository ID (e.g., 'owner-name').
 * @returns {Promise<string|null>} The note text or null.
 */
export const getNote = async (userId, repoId) => {
  if (!userId || !repoId) return null;
  try {
    const docRef = doc(db, NOTE_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data()[repoId] || "";
    }
    return ""; // No note found
  } catch (error) {
    console.error("Error getting note:", error);
    return "";
  }
};

/**
 * Saves a private note for a specific repository.
 * @param {string} userId - The unique Firebase user ID.
 * @param {string} repoId - The unique repository ID (e.g., 'owner-name').
 * @param {string} noteText - The note content to save.
 * @returns {Promise<void>}
 */
export const saveNote = async (userId, repoId, noteText) => {
  if (!userId) return;
  try {
    const docRef = doc(db, NOTE_COLLECTION, userId);

    // Use setDoc with merge to update the field without overwriting the whole document
    await setDoc(docRef, { [repoId]: noteText }, { merge: true });
  } catch (error) {
    console.error("Error saving note:", error);
  }
};

/**
 * Fetches all bookmarks for the current user.
 * @param {string} userId - The unique Firebase user ID.
 * @param {function} callback - Function to handle real-time updates (optional).
 * @returns {Promise<Object>} An object of bookmarked repositories keyed by repoId.
 */
export const getBookmarks = async (userId, callback = null) => {
  if (!userId) return {};
  try {
    const docRef = doc(db, BOOKMARK_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    const bookmarks = docSnap.exists() ? docSnap.data().repos || {} : {};

    // NOTE: For a real-time app, you'd use onSnapshot here with the callback.
    // For simplicity in this project, we return the data once.
    if (callback) {
      callback(bookmarks);
    }
    return bookmarks;
  } catch (error) {
    console.error("Error getting bookmarks:", error);
    return {};
  }
};

/**
 * Toggles the bookmark status for a repository.
 * @param {string} userId - The unique Firebase user ID.
 * @param {string} repoId - The unique repository ID (e.g., 'owner-name').
 * @param {Object} repoData - The minimal data needed to display the bookmarked repo.
 * @returns {Promise<void>}
 */
export const toggleBookmark = async (userId, repoId, repoData) => {
  if (!userId) return;
  try {
    const docRef = doc(db, BOOKMARK_COLLECTION, userId);
    const docSnap = await getDoc(docRef);

    let currentBookmarks = docSnap.exists() ? docSnap.data().repos || {} : {};
    let isCurrentlyBookmarked = !!currentBookmarks[repoId];

    if (isCurrentlyBookmarked) {
      // Remove bookmark
      const { [repoId]: _, ...newBookmarks } = currentBookmarks;
      currentBookmarks = newBookmarks;
    } else {
      // Add bookmark
      currentBookmarks = { ...currentBookmarks, [repoId]: repoData };
    }

    // Update the document
    await setDoc(docRef, { repos: currentBookmarks }, { merge: true });
  } catch (error) {
    console.error("Error toggling bookmark:", error);
  }
};
