import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore";
import { db } from '../Config/FirebaseConfig';
import Loader from '../Loader';
import Blog from '../Blog/Blog';

const UserProfileViewer = () => {
  const { userId } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId) {
        setError("No user ID provided");
        setLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, "users", userId));

        if (userDoc.exists()) {
          setUserData(userDoc.data());
        } else {
          setError("User not found");
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("Failed to load user profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  const defaultUserData = {
    name: "Unknown User",
    username: "unknown",
    email: "No email available",
    bio: "This user hasn't written a bio yet.",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#"
    }
  };

  const displayData = userData || defaultUserData;
  
  // Get the first letter of the username for the avatar
  const getAvatarLetter = () => {
    if (displayData.username && displayData.username.length > 0) {
      return displayData.username.charAt(0).toUpperCase();
    }
    return "U"; // Default letter if username is not available
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-2xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">Error</h2>
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 mt-16">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">User Profile</h1>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            View Only Mode
          </div>
        </div>

        {/* Profile Content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Info Card */}
          <div className="w-full md:w-1/3 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 dark:text-gray-100 text-gray-800">Personal Information</h2>
            
            <div className="flex flex-col items-center mb-6">
              {/* Avatar with first letter of username */}
              <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center border-4 border-white dark:border-gray-700 shadow-md mb-4">
                <span className="text-3xl font-bold text-white">{getAvatarLetter()}</span>
              </div>
              <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200">{displayData.name}</h3>
              <p className="text-gray-500 dark:text-gray-400">@{displayData.username}</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Name:</label>
                <p className="text-gray-800 dark:text-gray-200">{displayData.name}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Username:</label>
                <p className="text-gray-800 dark:text-gray-200">@{displayData.username}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email:</label>
                <p className="text-gray-800 dark:text-gray-200">{displayData.email}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">Social Media</h3>
                <div className="space-y-2">
                  {Object.entries(displayData.socials).map(([platform, url]) => (
                    <div key={platform} className="flex items-center">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-20 capitalize">
                        {platform}:
                      </span>
                      <a 
                        href={url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm"
                      >
                        {url !== '#' ? 'View Profile' : 'Not provided'}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* About Card */}
          <div className="flex-grow w-full bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 dark:text-gray-100 text-gray-800">About the Author</h2>
            <p className="text-gray-600 dark:text-gray-200 leading-relaxed">
              {displayData.bio}
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4 dark:text-gray-100 text-gray-800">User's Blog Posts</h2>
          <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
              Blog posts by {displayData.username} 
            </p>
            <Blog showAll={false} userId={userId}/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileViewer;