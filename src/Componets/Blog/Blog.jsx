import React from 'react';
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Sustainable Mining",
      excerpt: "How new technologies are making mining more environmentally friendly...",
      date: "June 15, 2023",
      category: "Sustainability"
    },
    {
      id: 2,
      title: "Bitcoin Halving 2024: What to Expect",
      excerpt: "Analysis of the upcoming Bitcoin halving and its potential impact on miners...",
      date: "May 28, 2023",
      category: "Crypto Mining"
    },
    {
      id: 3,
      title: "Gold Mining Techniques Through History",
      excerpt: "A historical overview of how gold mining has evolved over centuries...",
      date: "April 12, 2023",
      category: "Physical Mining"
    },
    {
      id: 4,
      title: "Optimizing Your Mining Rig for Maximum Efficiency",
      excerpt: "Practical tips to get the most out of your cryptocurrency mining hardware...",
      date: "March 30, 2023",
      category: "Hardware"
    }
  ];

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1 style={{color:'yellow'}}>Mining Blog</h1>
        <p>Insights, news, and updates from the mining industry</p>
      </section>

      <section className="blog-content">
        <div className="blog-grid">
          {blogPosts.map(post => (
            <div key={post.id} className="blog-card">
              <div className="blog-card-category">{post.category}</div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-card-footer">
                <span>{post.date}</span>
                <a href="#" className="read-more">Read More →</a>
              </div>
            </div>
          ))}
        </div>

        <div className="blog-sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul className="category-list">
              <li><a href="#">Physical Mining (12)</a></li>
              <li><a href="#">Crypto Mining (18)</a></li>
              <li><a href="#">Sustainability (9)</a></li>
              <li><a href="#">Hardware (15)</a></li>
              <li><a href="#">Industry News (22)</a></li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>Recent Posts</h3>
            <ul className="recent-posts">
              <li><a href="#">The Future of Sustainable Mining</a></li>
              <li><a href="#">Bitcoin Halving 2024: What to Expect</a></li>
              <li><a href="#">Gold Mining Techniques Through History</a></li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>Subscribe</h3>
            <p>Stay updated with our latest news and articles</p>
            <div className="subscribe-form">
              <input type="email" placeholder="Your email address" />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;