import './page.css';
import wooden from "../blogs/assets/wooden.avif"
import wooden1 from "../blogs/assets/wood1.jpg"
import wooden2 from "../blogs/assets/wood2.jpg"
import wooden3 from "../blogs/assets/wood3.jpg"
import wooden4 from "../blogs/assets/wood4.jpg"
import wooden5 from "../blogs/assets/wood5.jpg"
import wooden6 from "../blogs/assets/wood6.jpg"
import wooden7 from "../blogs/assets/wood7.jpg"
import wooden8 from "../blogs/assets/wood8.jpg"
import wooden9 from "../blogs/assets/wood9.jpg"
import blog1 from "../blogs/assets/2bhk.avif"
import blog2 from "../blogs/assets/2kbhk.jpg"
import blog3 from "../blogs/assets/2kbhkdraw.jpg"
import blog4 from "../blogs/assets/a-frame-1bhk.jpg"
import blog5 from "../blogs/assets/a-frame-design-2.jpg"
import blog6 from "../blogs/assets/Aframe.jpg"
import blog7 from "../blogs/assets/alpinepod.jpg"
import blog8 from "../blogs/assets/alpinevilla-1bhk.jpg"

const BlogGrid = () => {
  const posts = [
    {
      id: 1,
      image: wooden,
      author: 'Loom Craft Modular',
      date: 'Dec 1',
      readTime: '4 min read',
      title: 'Discovering Luxury Prefab Homes in India: Prefab Villas in India Advantages',
      views: 81,
      comments: 0,
    },
    {
      id: 2,
      image: wooden1,
      author: 'Loom Craft Modular',
      date: 'Nov 19',
      readTime: '4 min read',
      title: 'Luxury Weekend Retreats with Modular Design',
      views: 99,
      comments: 0,
    },
    {
      id: 3,
      image: wooden2,
      author: 'Loom Craft Modular',
      date: 'Nov 10',
      readTime: '4 min read',
      title: 'Defining Luxury in Modular Home Living',
      views: 33,
      comments: 0,
    },
    {
      id: 4,
      image: wooden3,
      author: 'Loom Craft Modular',
      date: 'Nov 3',
      readTime: '4 min read',
      title: 'Container Homes vs Prefab Modular Homes – Which Is Better?',
      views: 322,
      comments: 0,
    },
    {
      id: 4,
      image: wooden4,
      author: 'Loom Craft Modular',
      date: 'Nov 3',
      readTime: '4 min read',
      title: 'Why Modular Services Are a Smart Choice',
      views: 74,
      comments: 0,
    },
    {
      id: 5,
      image: wooden5,
      author: 'Loom Craft Modular',
      date: 'Oct 7',
      readTime: '4 min read',
      title: 'The Benefits of Prefab Homes in India',
      views: 153,
      comments: 0,
      likes: 2
    },
    {
      id: 6,
      image: wooden6,
      author: 'Loom Craft Modular',
      date: 'Oct 7',
      readTime: '3 min read',
      title: 'What Are the Disadvantages of Prefabricated Homes?',
      views: 170,
      comments: 0,
    },
    {
      id: 7,
      image: wooden7,
      author: 'Loom Craft Modular',
      date: 'Sep 30',
      readTime: '3 min read',
      title: 'Prefab Modular Home Prices in India (2025): Transparent Rates, What\'s Included, and How to...',
      views: 353,
      comments: 0,
    },
    { id: 7, image: wooden8, date: 'Sep 23', title: 'Which Is Better: Modular or Prefabricated Homes?', views: 85 },
    { id: 8, image: wooden9, date: 'Sep 22', title: 'Prefabricated Cabins in India: Uses and Benefits', views: 80 },
    { id: 9, image: blog1, author: 'Loom Craft Modular', date: 'Sep 13', read: '3 min read', title: 'Small Prefab Homes in India – Affordable, Modern & Sustainable Living', views: 161, comments: 1 },
    { id: 10, image: blog2, author: 'Loom Craft Modular', date: 'Sep 8', read: '4 min read', title: 'Modern Design Ideas for 2BHK Homes', views: 131, comments: 0 },
    { id: 11, image: blog3, date: 'Sep 8', title: '2 Bedroom Prefab House Price in India – A Complete Guide', views: 805 },
    { id: 12, image: blog4, date: 'Sep 6', title: 'Readymade Homes in India – The Future of Housing', views: 84 },
    { id: 15, image: blog5, date: 'Sep 4', readTime: '2 min read', title: 'Loom Crafts Installs 2 Modroom XL Loft Studio Cottages in Coorg, Karnataka', views: 289 },
    { id: 16, image: blog6, date: 'Sep 3', readTime: '3 min read', title: 'Second Home in the Hills – A Perfect Escape with Prefab Modular Cottages', views: 95, likes: 1 },
    { id: 17, image: blog7, date: 'Sep 1', readTime: '4 min read', title: 'Designing the Ultimate Luxury Weekend Retreat', views: 51 },
    { id: 18, image: blog8, date: 'Aug 30', readTime: '3 min read', title: 'Fire Resistance of Steel Structures vs Wooden Homes – What You Need to Know', views: 158 },

  ];

  return (
    
    <div className="main-wrapper">
    <div className="top-nav">
        <span className="nav-item-active">All Posts</span>
        <span className="search-icon"><input type="text" placeholder='Search' /></span>
      </div>

      <div className="post-grid">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="post-card" 
            style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%), url(${post.image})` }}
          >
            <div className="card-top-row">
              <div className="author-block">
                <div className="author-label">{post.author}</div>
                <div className="date-label">{post.date} • {post.readTime}</div>
              </div>
              <div className="options-dots">⋮</div>
            </div>

            <div className="card-bottom-row">
              <h2 className="card-headline">{post.title}</h2>
              <div className="hairline-divider"></div>
              <div className="footer-stats">
                <div className="stats-left">
                  <span>👁 {post.views}</span>
                  <span>💬 {post.comments}</span>
                </div>
                <div className="heart-icon">♡</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogGrid;