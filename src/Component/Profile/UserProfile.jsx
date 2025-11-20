import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Blog from '../Blog/Blog';
import SearchBar from '../SearchBar';
import { db } from '../Config/FirebaseConfig';
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from '../Hooks/useauthService';

const UserProfile = () => {
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState({
    name: "name",
    username: "username",
    email: "email@example.com",
    bio: "Write your bio here...",
    socials: {
      facebook: "#",
      instagram: "#",
      twitter: "#"
    }
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({...userData});
  
  // Function to get user initials
  const getUserInitials = () => {
    if (userData.name && userData.name !== "name") {
      return userData.name.charAt(0).toUpperCase();
    } else if (userData.username && userData.username !== "username") {
      return userData.username.charAt(0).toUpperCase();
    }
    return "U"; // Default initial if no username or name
  };

  // Function to generate a background color based on username
  const getAvatarColor = () => {
    const colors = [
      'bg-blue-500', 
    ];
    
    if (userData.username && userData.username !== "username") {
      const charCode = userData.username.charCodeAt(0);
      return colors[charCode % colors.length];
    }
    
    return 'bg-blue-500'; // Default color
  };

  // Fetch user data from Firestore on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data());
            setEditedData(userDoc.data());
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };
    
    fetchUserData();
  }, [currentUser]);

  const saveProfileToFirestore = async (data) => {
    try {
      await setDoc(doc(db, "users", currentUser.uid), data, { merge: true });
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  const handleEditToggle = async () => {
    if (isEditing) {
      setUserData(editedData);
      await saveProfileToFirestore(editedData);
    } else {
      setEditedData({...userData});
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSocialChange = (platform, value) => {
    setEditedData(prev => ({
      ...prev,
      socials: {
        ...prev.socials,
        [platform]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mt-16 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">User Profile</h1>
          <button 
            className={`px-4 py-2 rounded-lg font-semibold ${isEditing ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-500 hover:bg-blue-600'} text-white transition-colors`}
            onClick={handleEditToggle}
          >
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        {/* Profile Content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Info Card */}
          <div className="w-full md:w-1/3 bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 dark:text-gray-100 text-gray-800">Personal Information</h2>
            
            <div className="flex flex-col items-center mb-6">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-4xl font-bold ${getAvatarColor()} shadow-md mb-4`}>
                {getUserInitials()}
              </div>
              {isEditing && (
                <button className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  Change Avatar
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Name:</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={editedData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                  />
                ) : (
                  <p className="text-gray-800 dark:text-gray-200">{userData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Username:</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="username"
                    value={editedData.username}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                  />
                ) : (
                  <p className="text-gray-800 dark:text-gray-200">{userData.username}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email:</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editedData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                  />
                ) : (
                  <p className="text-gray-800 dark:text-gray-200">{userData.email}</p>
                )}
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">Social Media</h3>
                <div className="space-y-2">
                  {Object.entries(userData.socials).map(([platform, url]) => (
                    <div key={platform} className="flex items-center">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-20 capitalize">
                        {platform}:
                      </span>
                      {isEditing ? (
                        <input
                          type="url"
                          value={editedData.socials[platform] || ""}
                          onChange={(e) => handleSocialChange(platform, e.target.value)}
                          className="flex-1 px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                          placeholder={`${platform} URL`}
                        />
                      ) : (
                        <a 
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm"
                        >
                          {platform}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* About Card */}
          <div className="flex-grow w-full bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 dark:text-gray-100 text-gray-800">About the Author</h2>
            {isEditing ? (
              <textarea
                name="bio"
                value={editedData.bio}
                onChange={handleInputChange}
                rows="6"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
              />
            ) : (
              <p className="text-gray-600 dark:text-gray-200 leading-relaxed">
                {userData.bio}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8">
          <SearchBar />
          <Blog userId={currentUser.uid} showAll={false} />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;