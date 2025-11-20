import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../Hooks/useauthService';
import { db } from '../Config/FirebaseConfig';
import toast from 'react-hot-toast';
import SearchBar from '../SearchBar';
import { 
  collection, 
  getDocs,
  getDoc,
  query, 
  orderBy, 
  where, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import Loader from '../Loader';

// Blog Component
const Blog = ({ showAll = true, userId = null }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [needsIndex, setNeedsIndex] = useState(false);
  const [deletingPostId, setDeletingPostId] = useState(null);
  const [expandedPosts, setExpandedPosts] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        let postsQuery;
        let allPosts = [];

        if (showAll) {
          // Fetch all posts (anyone can see them)
          postsQuery = query(
            collection(db, "posts"),
            orderBy("createdAt", "desc")
          );
        } else {
          // Fetch posts for the given userId only
          if (!userId) {
            setPosts([]);
            setFilteredPosts([]);
            setLoading(false);
            return;
          }

          try {
            postsQuery = query(
              collection(db, "posts"),
              where("authorId", "==", userId),
              orderBy("createdAt", "desc")
            );
          } catch (indexError) {
            if (indexError.message.includes('index')) {
              setNeedsIndex(true);
              console.warn('Index not ready yet, using client-side filtering');
              
              const allPostsQuery = query(
                collection(db, "posts"),
                orderBy("createdAt", "desc")
              );
              const querySnapshot = await getDocs(allPostsQuery);
              
              querySnapshot.forEach((doc) => {
                const postData = { id: doc.id, ...doc.data() };
                if (postData.authorId === userId) {
                  allPosts.push(postData);
                }
              });
              
              setPosts(allPosts);
              setFilteredPosts(allPosts);
              setLoading(false);
              return;
            }
            throw indexError;
          }
        }

        // Run query normally
        const querySnapshot = await getDocs(postsQuery);
        querySnapshot.forEach((doc) => {
          allPosts.push({ id: doc.id, ...doc.data() });
        });

        setPosts(allPosts);
        setFilteredPosts(allPosts);
        setError(null);
      } catch (error) {
        console.error("Error fetching posts:", error);
        if (error.message.includes('index')) {
          setNeedsIndex(true);
          setError("Database index is still building. Please try again in a few minutes.");
        } else {
          setError("Failed to load posts");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [showAll, userId]);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId || showAll) return;
      
      try {
        const userdoc = doc(db, "users", userId);
        const userSnapshot = await getDoc(userdoc);
        
        if (userSnapshot.exists()) {
          setUserData(userSnapshot.data());
        } else {
          console.warn("User not found");
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };

    fetchUserData();
  }, [userId, showAll, location]);

  // Search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredPosts(posts);
      return;
    }
    const searchTerm = query.toLowerCase().trim();
    const filtered = posts.filter(post => {
      const titleMatch = post.title?.toLowerCase().includes(searchTerm);
      const contentMatch = post.content?.toLowerCase().includes(searchTerm);
      const authorMatch = post.author?.toLowerCase().includes(searchTerm) || 
                          post.authorEmail?.toLowerCase().includes(searchTerm);
      return titleMatch || contentMatch || authorMatch;
    });
    setFilteredPosts(filtered);
  };

  // Edit
  const handleEdit = (postId) => {
    if (!currentUser) {
      toast.error("Please log in to edit posts");
      return;
    }
    navigate(`/editpost/${postId}`);
  };

  // Delete
  const handleDelete = async (postId) => {
    if (!currentUser) {
      toast.error("Please log in to delete posts");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }
    try {
      setDeletingPostId(postId);
      await deleteDoc(doc(db, "posts", postId));
      const updatedPosts = posts.filter(post => post.id !== postId);
      setPosts(updatedPosts);
      setFilteredPosts(updatedPosts);
      toast.success("Post deleted successfully!");
    } catch (error) {
      console.error("Error deleting post:", error);
      toast.error("Failed to delete post. Please try again.");
    } finally {
      setDeletingPostId(null);
    }
  };

  const handleLike = (postId) => {
    if (!currentUser) {
      toast.error("Please log in to like posts");
      return;
    }
    console.log("Liking post:", postId);
  };

  const toggleExpand = (postId) => {
    setExpandedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const getInitials = (post) => {
    const name = post.author || post.authorEmail || "U";
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown date";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const truncateContent = (content, limit = 60) => {
    if (!content) return "";
    if (content.length <= limit) return content;
    return content.substring(0, limit) + '...';
  };

  if (loading) {
    return (
      <div className="flex-grow p-5 max-w-7xl mx-auto">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-grow p-5 max-w-7xl mx-auto">
        <div className="text-center py-12">
          <div className="text-red-500 text-lg mb-4">{error}</div>
          {needsIndex && (
            <div className="mb-4 p-4 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                The database index is being created. This usually takes 2-5 minutes.
              </p>
              <p className="text-yellow-800 dark:text-yellow-200 mt-2">
                Please refresh the page in a few minutes.
              </p>
            </div>
          )}
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {showAll && (
        <SearchBar 
          onSearch={handleSearch} 
          placeholder="Search by title, content, or author..." 
        />
      )}

      {searchQuery && (
        <div className="px-6 mb-4">
          <p className="text-gray-600 dark:text-gray-400">
            {filteredPosts.length === 0 
              ? `No results found for "${searchQuery}"` 
              : `Found ${filteredPosts.length} post${filteredPosts.length !== 1 ? 's' : ''} for "${searchQuery}"`}
          </p>
          <button 
            onClick={() => handleSearch('')}
            className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm mt-1"
          >
            Clear search
          </button>
        </div>
      )}

      {filteredPosts.length === 0 && !searchQuery ? (
        <div className="flex-grow p-5">
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-500 dark:text-gray-400">
              {showAll ? "No blog posts yet." : "This user hasn't posted anything yet."}
            </h3>
            {!showAll && currentUser?.uid === userId && (
              <p className="mt-4">
                <Link 
                  to="/create-post" 
                  className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Create your first post
                </Link>
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 p-4 md:p-6 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700 flex flex-col">
              <div className="p-5 pb-3">
                <h3 className="font-bold text-xl md:text-2xl text-gray-800 dark:text-white leading-tight line-clamp-2 mb-2">
                  {post.title}
                </h3>
                
                <div className="flex items-center mb-4">
                  <Link to={currentUser ? `/userprofileviewer/${post.authorId || 'unknown'}` : '#'} 
                        onClick={!currentUser ? (e) => { e.preventDefault(); toast.error("Please log in to view profiles"); } : undefined}>
                    <div className="rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold">
                      {getInitials(post)}
                    </div>
                  </Link>
                  <div className="ml-3">
                    <h4 className="font-medium text-sm text-gray-800 dark:text-gray-100">
                      {post.author || post.authorEmail || "Unknown Author"}
                    </h4>
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                      <span>{formatDate(post.createdAt)}</span>
                      <span className="mx-1">•</span>
                      <span>{post.time || '5 min read'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-5 pt-0 flex flex-col flex-grow">
                <div className="mb-4 text-gray-600 dark:text-gray-300">
                  {expandedPosts[post.id] ? (
                    <p className="whitespace-pre-line">{post.content}</p>
                  ) : (
                    <p>{truncateContent(post.content)}</p>
                  )}
                  
                  {post.content && post.content.length > 60 && (
                    <button 
                      onClick={() => toggleExpand(post.id)}
                      className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium mt-2"
                    >
                      {expandedPosts[post.id] ? 'Read Less' : 'Read More'}
                    </button>
                  )}
                </div>
                
                <div className="mt-auto">
                  <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex space-x-4">
                      <button 
                        onClick={() => handleLike(post.id)}
                        className="flex items-center hover:text-blue-500 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                        </svg>
                        {post.likes || 0}
                      </button>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                        </svg>
                        {post.comments || 0} comments
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                    <Link to={`/readmore/${post.id}`}>
                      <button className="text-blue-500 cursor-pointer hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm">
                        Full Article
                      </button>
                    </Link>
                    
                    {!showAll && currentUser && currentUser.uid === userId && (
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => handleEdit(post.id)}
                          className="text-green-500 hover:text-green-700 text-sm font-medium"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(post.id)}
                          disabled={deletingPostId === post.id}
                          className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50"
                        >
                          {deletingPostId === post.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div> 
      )}
    </div>
  );
};

export default Blog;
