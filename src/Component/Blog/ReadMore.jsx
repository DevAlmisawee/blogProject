import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../Config/FirebaseConfig';
import { useAuth } from '../Hooks/useauthService';
import Loader from '../Loader';
import toast from 'react-hot-toast';

const ReadMore = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        if (!id) {
          toast.error('No post ID provided');
          setLoading(false);
          return;
        }

        const postDoc = doc(db, 'posts', id);
        const postSnapshot = await getDoc(postDoc);
        
        if (!postSnapshot.exists()) {
          toast.error('Post not found');
          setLoading(false);
          return;
        }
        
        const postData = { id: postSnapshot.id, ...postSnapshot.data() };
        setPost(postData);
        
      } catch (err) {
        console.error('Error fetching post:', err);
        toast.error('Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const getInitials = (author) => {
    if (!author) return "U";
    
    const name = author.name || author.authorEmail || "Unknown";
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown date";
    
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <>
        <Loader />
      </>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-100 px-4 py-3 rounded relative">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error || 'Post not found'}</span>
            <div className="mt-4">
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-4"
              >
                Go Back
              </button>
              <Link
                to="/"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-5 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Posts
        </button>

        {/* Post content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
          {/* Title header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
            <h1 className="font-bold text-3xl">{post.title}</h1>
          </div>
          
          <div className="p-6">
            {/* Author info */}
            <div className="flex items-center mb-6">
              <Link to={`/userprofileviewer/${post.authorId || 'unknown'}`}>
                <div className="rounded-full w-12 h-12 flex items-center justify-center bg-blue-500 text-white font-bold text-lg">
                  {getInitials(post)}
                </div>
              </Link>
              <div className="ml-4">
                <h4 className="font-medium text-gray-800 dark:text-gray-100 text-lg">
                  {post.author || post.authorEmail || "Unknown Author"}
                </h4>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <span>{formatDate(post.createdAt)}</span>
                  <span className="mx-2">•</span>
                  <span>{post.time || '5 min read'}</span>
                  {post.updatedAt && (
                    <>
                      <span className="mx-2">•</span>
                      <span>Updated {formatDate(post.updatedAt)}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            {/* Post content */}
            <div className="prose dark:prose-invert max-w-none mb-8">
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                {post.content}
              </p>
            </div>
            
            {/* Like and comment stats */}
            <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                </svg>
                {post.likes || 0} likes
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                {post.comments || 0} comments
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-4">
                <button className="flex items-center text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                  </svg>
                  Like
                </button>
                <button className="flex items-center text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                  Comment
                </button>
              </div>
              
              {/* Edit/Delete buttons for post author */}
              {currentUser?.uid === post.authorId && (
                <div className="flex space-x-2">
                  <Link 
                    to={`/editpost/${post.id}`}
                    className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm"
                  >
                    Edit
                  </Link>
                  <button className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm">
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comments section - placeholder for future implementation */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Comments</h3>
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            Comments feature coming soon!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReadMore;