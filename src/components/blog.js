import { ArrowRight, Calendar, Clock } from 'lucide-react';
import '../assests/blog.css';

const blogs = [
  {
    title: "Why Discipline Beats Motivation",
    excerpt: "Consistency is the real transformation tool.",
    description: "Motivation fades, but discipline builds the foundation for lasting change. Learn why showing up every day matters more than feeling inspired.",
    category: "Mindset",
    readTime: "5 min read",
    date: "Jan 15, 2026",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    link: "https://docs.google.com/document/d/1fW-JV2qQptaS-AfaPQAp1yyT0h5kbZ8FpKOr_hCT3_o/edit?tab=t.0"
  },
  {
    title: "Fitness Without Extremes",
    excerpt: "Why sustainable habits outperform shortcuts.",
    description: "Crash diets and extreme workouts promise quick results but rarely last. Discover how building sustainable habits creates real, long-term transformation.",
    category: "Training",
    readTime: "7 min read",
    date: "Jan 12, 2026",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    link: "https://docs.google.com/document/d/1IiH0KidKMfyk9BLh552Xhyga6WSAPylByAqqDyDzFrc/edit?tab=t.0"
  },
  {
    title: "Nutrition Basics That Actually Work",
    excerpt: "Simple principles for lasting results.",
    description: "Cut through the noise of fad diets and conflicting advice. These fundamental nutrition principles will help you build a healthy relationship with food.",
    category: "Nutrition",
    readTime: "6 min read",
    date: "Jan 8, 2026",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    link: "https://docs.google.com/document/d/1IiH0KidKMfyk9BLh552Xhyga6WSAPylByAqqDyDzFrc/edit?tab=t.oqnnf0es4kzk"
  },
  {
    title: "Building Your Training Foundation",
    excerpt: "Master the fundamentals first.",
    description: "Before chasing advanced techniques, master the basics. Learn the foundational movements and principles that will support your fitness journey for life.",
    category: "Training",
    readTime: "8 min read",
    date: "Jan 5, 2026",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    link: "https://docs.google.com/document/d/1IiH0KidKMfyk9BLh552Xhyga6WSAPylByAqqDyDzFrc/edit?tab=t.k1qfs0s7crb9"
  }
];

function Blog() {
  const handleReadMore = (link) => {
    console.log(`Reading`);
    window.open(link, "_blank");

    // Add your navigation logic here
    // Example: navigate(`/blog/${blogTitle.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <section id="blogs">
      <div className="blog-container">
        <div className="blog-header">
          <h1 className="blogs-title">Insights & Articles</h1>
          <p className="blog-subtitle">
            Thoughts on discipline, health, nutrition, and sustainable fitness.
          </p>
        </div>

        <div className="blogs-grid">
          {blogs.map((blog, index) => (
            <article key={index} className="blog-card">
              <div className="blog-image-wrapper">
                <img src={blog.image} alt={blog.title} className="blog-image" />
                <div className="blog-category">{blog.category}</div>
              </div>

              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">
                    <Calendar size={14} />
                    {blog.date}
                  </span>
                  <span className="blog-read-time">
                    <Clock size={14} />
                    {blog.readTime}
                  </span>
                </div>

                <h2 className="blog-title">{blog.title}</h2>
                <p className="blog-excerpt">{blog.excerpt}</p>
                <p className="blog-description">{blog.description}</p>

                <button 
                  className="read-more-btn"
                  onClick={() => handleReadMore(blog.link)}
                >
                  Read Article
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;