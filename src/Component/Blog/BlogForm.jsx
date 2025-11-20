import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Hooks/useauthService';
import { db } from '../Config/FirebaseConfig';
import { setDoc, doc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const BlogForm = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    time: '5 min read'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = toast.error('Title is required');
    if (!formData.content.trim()) newErrors.content = toast.error('Content is required');
    if (formData.content.length < 50) newErrors.content = toast.error('Content should be at least 50 characters');
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    if (currentUser) {
      await setDoc(doc(db, "posts", `${currentUser.uid}${Date.now()}`), {
        title: formData.title,
        content: formData.content,
        time: formData.time,
        authorId: currentUser.uid,
        authorEmail: currentUser.email,
        createdAt: new Date().toISOString()
      });
    }
    // Reset form
    setFormData({
      title: '',
      content: '',
      time: '5 min read'
    });
    
    // Navigate back to blog list or show success message
    navigate('/');
  };

  return (
      <div className="max-w-4xl mt-17 mx-auto p-6  bg-gray-100 dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Create New Blog Post</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className= 'w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white'
            placeholder="Enter blog title"
          />
        </div>
        
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            rows="8"
            className= 'w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white'
            placeholder="Write your blog content here..."
          />
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {formData.content.length} characters (minimum 50 required)
          </p>
        </div>
        
        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Reading Time
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="2 min read">2 min read</option>
            <option value="5 min read">5 min read</option>
            <option value="8 min read">8 min read</option>
            <option value="10 min read">10 min read</option>
            <option value="15 min read">15 min read</option>
          </select>
        </div>
        
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;