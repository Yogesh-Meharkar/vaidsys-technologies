import "./App.css";
import { Routes, Route, Link, useParams } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog/:id" element={<BlogDetails />} />
    </Routes>
  );
}

// ---------------- HOME PAGE ----------------
function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <BlogSection />
      <Footer />
    </div>
  );
}

// NAVBAR
function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Blogify</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/blogs" style={styles.link}>Blogs</Link>
        <Link to="/about" style={styles.link}>About</Link>
      </div>
    </nav>
  );
}

// HERO
function Hero() {
  return (
    <section style={styles.hero}>
      <h1>Discover Amazing Blogs</h1>
      <p>Read insightful articles written by creative minds.</p>
      <button style={styles.btn}>Start Reading</button>
    </section>
  );
}

// ---------------- BLOG DATA ----------------
const blogs = [
  {
    id: 1,
    title: "How to Learn Web Development",
    desc: "A roadmap to become a full-stack developer.",
    content:
      "Web development is one of the most in-demand skills today. Start with HTML, CSS and JavaScript. Then move to React and Node.js.\n\nLearning web development requires consistency. Build projects like To-Do apps, portfolios, blogs and APIs. Join communities, contribute to open-source, and practice daily.\n\nFocus on building real-world projects to showcase your skills. Understand Git, version control, and deployment techniques. This approach will make you job-ready and confident in full-stack development.",
    author: "Yogesh",
    date: "5 Jan 2026",
    image:"https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
  },
  {
    id: 2,
    title: "Top JavaScript Tricks",
    desc: "Improve your coding skills instantly.",
    content:
      "JavaScript has many powerful features like async-await, destructuring, template literals, map, filter and reduce.\n\nAdvanced tips:\n- Master closures, scopes, and hoisting.\n- Understand event loop and asynchronous behavior.\n- Optimize code with memoization and debouncing.\n- Learn ES6+ features for cleaner code.\n- Practice building dynamic UI with DOM manipulation and frameworks like React.\n\nBy mastering these, you’ll write efficient, clean, and maintainable JavaScript code.",
    author: "Admin",
    date: "6 Jan 2026",
    image:"https://images.unsplash.com/photo-1555066931-4365d14bab8c"
  },
  {
    id: 3,
    title: "Why Blogging Matters",
    desc: "Express ideas & build your personal brand.",
    content:
      "Blogging helps you think clearly, improve writing skills and share knowledge with the world.\n\nIt builds your personal brand, improves career opportunities, and strengthens your communication skills. Regular blogging can showcase expertise, attract clients, and even create passive income streams. Always focus on consistency, quality, and engaging content.",
    author: "Writer",
    date: "7 Jan 2026",
    image:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
  }
];

// ---------------- BLOG SECTION ----------------
function BlogSection() {
  return (
    <section style={styles.blogSection}>
      {blogs.map(blog => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </section>
  );
}

// BLOG CARD
function BlogCard({ blog }) {
  return (
    <div style={styles.card}>
      <img src={blog.image} style={{ width:"100%", borderRadius:10 }} />
      <h3>{blog.title}</h3>
      <p>{blog.desc}</p>
      <Link to={`/blog/${blog.id}`}>
        <button style={styles.readBtn}>Read More →</button>
      </Link>
    </div>
  );
}

// ---------------- BLOG DETAILS PAGE ----------------
function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id == id);

  if (!blog) return <h2 style={{ padding: 40 }}>Blog Not Found</h2>;

  return (
    <div style={styles.detailsWrapper}>
      <div style={styles.detailsCard}>
        <img src={blog.image} style={styles.banner} />
        <button style={styles.backBtn} onClick={() => window.history.back()}>
          ← Back
        </button>
        <h1>{blog.title}</h1>
        <div style={styles.meta}>
          <span>✍ {blog.author}</span>
          <span>📅 {blog.date}</span>
        </div>
        <p style={styles.detailsText}>
          {blog.content.split("\n").map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

// ---------------- BLOGS PAGE ----------------
function Blogs() {
  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign:"center", marginTop:30 }}>All Blogs</h2>
      <BlogSection />
      <Footer />
    </div>
  );
}

// ---------------- ABOUT PAGE ----------------
function About() {
  return (
    <div>
      <Navbar />
      <div style={{ padding:40 }}>
        <h1>About Us</h1>
        <p>
          Blogify is a simple blogging platform where readers can explore amazing blogs
          and writers can share knowledge with the world.
        </p>
      </div>
      <Footer />
    </div>
  );
}

// ---------------- FOOTER ----------------
function Footer() {
  return (
    <footer style={styles.footer}>
      © 2026 • Built with ❤️ by Yogesh
    </footer>
  );
}

// ---------------- STYLES ----------------
const styles = {
  nav:{
    padding:"15px 50px",
    background:"#111",
    color:"white",
    display:"flex",
    justifyContent:"space-between"
  },
  link:{
    marginLeft:20,
    color:"white",
    textDecoration:"none"
  },
  hero:{
    textAlign:"center",
    padding:"80px 20px",
    background:"linear-gradient(135deg,#1f1c2c,#928dab)",
    color:"white"
  },
  btn:{
    padding:"10px 20px",
    borderRadius:8,
    border:"none",
    cursor:"pointer"
  },
  blogSection:{
    display:"grid",
    gridTemplateColumns:"repeat(3,1fr)",
    gap:20,
    padding:40
  },
  card:{
    padding:20,
    borderRadius:10,
    background:"white",
    boxShadow:"0 5px 20px rgba(0,0,0,0.1)"
  },
  readBtn:{
    marginTop:10,
    padding:"8px 15px",
    borderRadius:6,
    border:"none",
    cursor:"pointer",
    background:"black",
    color:"white"
  },
  detailsWrapper:{
    display:"flex",
    justifyContent:"center",
    padding:40
  },
  detailsCard:{
    maxWidth:800,
    background:"white",
    padding:20,
    borderRadius:12,
    boxShadow:"0 10px 40px rgba(0,0,0,0.1)"
  },
  banner:{
    width:"100%",
    borderRadius:12
  },
  backBtn:{
    marginTop:10,
    border:"none",
    background:"none",
    cursor:"pointer"
  },
  meta:{
    display:"flex",
    justifyContent:"space-between",
    color:"gray"
  },
  detailsText:{
    marginTop:20,
    lineHeight:"28px",
    fontSize:17
  },
  footer:{
    marginTop:50,
    textAlign:"center",
    padding:20,
    background:"#111",
    color:"white"
  }
};