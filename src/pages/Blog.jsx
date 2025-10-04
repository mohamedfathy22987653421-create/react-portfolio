import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogPosts } from '../redux/actions/blogActions';
import './Blog.css';

const Blog = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.blog);

  useEffect(() => {
    dispatch(fetchBlogPosts());
  }, [dispatch]);

  return (
    <div className="blog-page">
      <h1>My Blog Posts</h1>

      {loading && <p>Loading blog posts...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="blog-list">
        {posts.map((post) => (
          <div className="blog-card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.description || post.excerpt}</p>
            <p><small>{new Date(post.published_at).toLocaleDateString()}</small></p>
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              Read More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;