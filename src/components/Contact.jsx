import React, { useState, useEffect, useMemo } from 'react';
import AsosiyNavbar from './AsosiyNavbar';

function Contact() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getPosts() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) throw new Error("API da muammo bor");

        const data = await res.json();
        setPosts(data.slice(0, 20));
        setLoading(false);

      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    }

    getPosts();
  }, []);
  const postsCards = useMemo(() => {
    return posts.map((post) => (
      <div
        key={post.id}
        className="
          bg-gray-400/10
          text-blue-300
          backdrop-blur-lg
          border border-blue-300/20
          rounded-2xl
          p-6
          shadow-xl
          hover:scale-105
          hover:shadow-blue-400/30
          transition
          duration-300
          space-y-4
        "
      >
        <h2 className="text-xl font-bold text-white">{post.title}</h2>
        <p className="text-sm opacity-80 whitespace-pre-line">{post.body}</p>

        <div className="mt-4 text-xs opacity-70 border-t border-blue-300/20 pt-2">
          🆔 Post ID: {post.id} | 👤 User ID: {post.userId}
        </div>
      </div>
    ));
  }, [posts]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <AsosiyNavbar />
      <div className="text-center py-10">
        <h1 className="text-5xl font-bold text-blue-300 mb-2">Posts</h1>
        <p className="text-gray-300 max-w-xl mx-auto">
          Fetching posts from API. Showing first 20 posts.
        </p>
      </div>
      <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {postsCards}
      </div>
    </div>
  );
}

export default Contact;
