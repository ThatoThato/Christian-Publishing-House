import { useState, useEffect } from "react";

const ZTF = "Zacharias Tanee Fomum";
const DEFAULT_BOOKS = [
  // ─── THE WAY SERIES ───
  { id: "ztf-way-life", title: "The Way of Life", author: ZTF, category: "discipleship", price: 120, studentPrice: 85, rating: 4.9, reviews: 312, featured: true, bestseller: true, description: "A foundational work on salvation, repentance, and beginning the Christian journey. Essential reading for every believer." },
  { id: "ztf-way-obedience", title: "The Way of Obedience", author: ZTF, category: "discipleship", price: 120, studentPrice: 85, rating: 4.9, reviews: 287, featured: true, bestseller: true, description: "The biblical path of obedience — why it matters, how to walk in it, and the blessings that follow a surrendered life." },
  { id: "ztf-way-discipleship", title: "The Way of Discipleship", author: ZTF, category: "discipleship", price: 120, studentPrice: 85, rating: 4.8, reviews: 198, featured: true, bestseller: false, description: "Understanding what it truly means to follow Jesus as a disciple in every area of life." },
  { id: "ztf-way-character", title: "The Way of Christian Character", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.8, reviews: 176, featured: true, bestseller: false, description: "Building godly character as the foundation of effective Christian living and leadership." },
  { id: "ztf-way-power", title: "The Way of Spiritual Power", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.9, reviews: 245, featured: true, bestseller: true, description: "Understanding and walking in the power of the Holy Spirit for victorious Christian living." },
  { id: "ztf-way-warfare", title: "The Way of Spiritual Warfare", author: ZTF, category: "prayer", price: 150, studentPrice: 105, rating: 4.8, reviews: 210, featured: false, bestseller: false, description: "Equipping believers to stand firm against spiritual opposition through prayer, faith, and the Word." },
  { id: "ztf-way-encouragement", title: "The Way of Spiritual Encouragement", author: ZTF, category: "inspiration", price: 120, studentPrice: 85, rating: 4.7, reviews: 165, featured: false, bestseller: false, description: "How to encourage yourself and others in the Lord during difficult seasons." },
  { id: "ztf-way-loving", title: "The Way of Loving the Lord", author: ZTF, category: "devotionals", price: 120, studentPrice: 85, rating: 4.9, reviews: 234, featured: false, bestseller: true, description: "A deep exploration of what it means to love God with all your heart, soul, mind, and strength." },
  { id: "ztf-way-praying", title: "The Way of Victorious Praying", author: ZTF, category: "prayer", price: 150, studentPrice: 105, rating: 4.9, reviews: 301, featured: false, bestseller: true, description: "Unlocking the secrets of powerful, faith-filled prayer that moves heaven." },
  { id: "ztf-way-service", title: "The Way of Christian Service", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.7, reviews: 178, featured: false, bestseller: false, description: "Principles for serving God and others with excellence and humility." },
  { id: "ztf-way-suffering", title: "The Way of Suffering for Christ", author: ZTF, category: "discipleship", price: 120, studentPrice: 85, rating: 4.8, reviews: 145, featured: false, bestseller: false, description: "Understanding the role of suffering in the believer's walk and how to endure with joy." },

  // ─── PRAYER & WORSHIP ───
  { id: "ztf-intercession", title: "The Practice of Intercession", author: ZTF, category: "prayer", price: 250, studentPrice: 175, rating: 4.9, reviews: 334, featured: false, bestseller: true, description: "A transformative guide to the ministry of intercession — praying effectively for others and nations." },
  { id: "ztf-praying-power", title: "Praying with Power", author: ZTF, category: "prayer", price: 200, studentPrice: 140, rating: 4.8, reviews: 256, featured: false, bestseller: true, description: "How to pray with authority, power, and effectiveness in every situation." },
  { id: "ztf-waiting", title: "Waiting on the Lord in Prayer", author: ZTF, category: "prayer", price: 250, studentPrice: 175, rating: 4.9, reviews: 198, featured: false, bestseller: false, description: "The discipline and reward of waiting on God in prayer and communion." },
  { id: "ztf-supplication", title: "The Ministry of Supplication", author: ZTF, category: "prayer", price: 250, studentPrice: 175, rating: 4.8, reviews: 187, featured: false, bestseller: false, description: "Understanding and practicing the ministry of earnest supplication before God." },
  { id: "ztf-fasting", title: "The Ministry of Fasting", author: ZTF, category: "prayer", price: 250, studentPrice: 175, rating: 4.8, reviews: 212, featured: false, bestseller: true, description: "Biblical principles and practical guidance for the ministry of fasting." },
  { id: "ztf-praise", title: "The Ministry of Praise and Thanksgiving", author: ZTF, category: "prayer", price: 250, studentPrice: 175, rating: 4.7, reviews: 176, featured: false, bestseller: false, description: "The power of praise and thanksgiving in the believer's daily walk." },
  { id: "ztf-worshipper", title: "The Secluded Worshipper", author: ZTF, category: "devotionals", price: 250, studentPrice: 175, rating: 4.9, reviews: 223, featured: false, bestseller: true, description: "Discovering the beauty and power of private worship and intimacy with God." },
  { id: "ztf-encounters", title: "Daily Dynamic Encounters with God", author: ZTF, category: "devotionals", price: 100, studentPrice: 70, rating: 4.8, reviews: 289, featured: false, bestseller: true, description: "Daily devotional readings designed to help you encounter God in a fresh, powerful way every day." },

  // ─── LEADERSHIP & SERVICE ───
  { id: "ztf-making-disciples", title: "The Making of Disciples", author: ZTF, category: "leadership", price: 170, studentPrice: 120, rating: 4.8, reviews: 198, featured: false, bestseller: false, description: "Practical wisdom on discipling others — essential for student leaders and campus ministry workers." },
  { id: "ztf-disciples-of-jesus", title: "Disciples of Jesus Christ to Make Disciples for Jesus Christ", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.7, reviews: 156, featured: false, bestseller: false, description: "The mandate to make disciples and how to fulfill it effectively." },
  { id: "ztf-leader-god", title: "The Leader and His God", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.8, reviews: 167, featured: false, bestseller: false, description: "The essential relationship between a leader and God that determines effectiveness." },
  { id: "ztf-church-planting", title: "Church Planting Strategies", author: ZTF, category: "leadership", price: 200, studentPrice: 140, rating: 4.7, reviews: 134, featured: false, bestseller: false, description: "Strategic approaches to planting and growing churches in various contexts." },
  { id: "ztf-power-service", title: "Power for Service", author: ZTF, category: "leadership", price: 100, studentPrice: 70, rating: 4.7, reviews: 145, featured: false, bestseller: false, description: "Receiving and walking in the power needed for effective Christian service." },
  { id: "ztf-crucible", title: "In the Crucible for Service", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.8, reviews: 156, featured: false, bestseller: false, description: "How God uses trials and testing to prepare His servants for greater ministry." },
  { id: "ztf-new-covenant", title: "The Ministers and the Ministry of the New Covenant", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.7, reviews: 123, featured: false, bestseller: false, description: "Understanding the nature of New Covenant ministry and those called to it." },
  { id: "ztf-overcome-servant", title: "The Overcomer as a Servant of Man", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.6, reviews: 112, featured: false, bestseller: false, description: "The paradox of overcoming through service — leading by serving others." },
  { id: "ztf-vision", title: "Vision, Burden, Action", author: ZTF, category: "leadership", price: 150, studentPrice: 105, rating: 4.8, reviews: 189, featured: false, bestseller: false, description: "From receiving God's vision to carrying the burden and taking decisive action." },
  { id: "ztf-labor", title: "The Dignity of Manual Labor", author: ZTF, category: "leadership", price: 120, studentPrice: 85, rating: 4.6, reviews: 98, featured: false, bestseller: false, description: "Honouring God through the work of our hands and the dignity of all honest labour." },
  { id: "ztf-cross", title: "The Cross in the Life and Ministry of the Believer", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.8, reviews: 167, featured: false, bestseller: false, description: "Understanding the centrality of the cross in every aspect of the believer's life." },

  // ─── EVANGELISM & MISSIONS ───
  { id: "ztf-missionary", title: "A Missionary Heart and a Missionary Life", author: ZTF, category: "missions", price: 150, studentPrice: 105, rating: 4.7, reviews: 145, featured: false, bestseller: false, description: "Developing a heart for missions and living a life that reflects God's global purposes." },
  { id: "ztf-win-souls", title: "You Can Lead Someone to Christ Today", author: ZTF, category: "missions", price: 120, studentPrice: 85, rating: 4.8, reviews: 234, featured: false, bestseller: true, description: "Practical guidance on sharing the gospel and leading people to faith in Christ." },
  { id: "ztf-36-reasons", title: "36 Reasons to Win Souls for Christ", author: ZTF, category: "missions", price: 120, studentPrice: 85, rating: 4.7, reviews: 167, featured: false, bestseller: false, description: "Compelling reasons that should motivate every believer to be active in soul winning." },
  { id: "ztf-soul-winning", title: "Soul Winning", author: ZTF, category: "missions", price: 120, studentPrice: 85, rating: 4.7, reviews: 178, featured: false, bestseller: false, description: "The art and heart of winning souls for the Kingdom of God." },
  { id: "ztf-sower", title: "The Sower, the Seed, and the Heart of Men", author: ZTF, category: "missions", price: 150, studentPrice: 105, rating: 4.8, reviews: 156, featured: false, bestseller: false, description: "Understanding the parable of the sower and its implications for evangelism." },
  { id: "ztf-jesus-answer", title: "Jesus Is the Answer", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.8, reviews: 267, featured: false, bestseller: true, description: "No matter the question, Jesus Christ remains the ultimate answer for every human need." },
  { id: "ztf-house-church", title: "The House Church in God's Eternal Purposes", author: ZTF, category: "missions", price: 200, studentPrice: 140, rating: 4.6, reviews: 98, featured: false, bestseller: false, description: "The role of house churches in God's plan and how to establish them effectively." },

  // ─── SPIRITUAL GROWTH ───
  { id: "ztf-progress", title: "Making Spiritual Progress (Vol 1-3)", author: ZTF, category: "discipleship", price: 200, studentPrice: 140, rating: 4.8, reviews: 234, featured: false, bestseller: true, description: "A comprehensive three-volume guide to growing spiritually and making measurable progress in your walk with God." },
  { id: "ztf-laziness", title: "Deliverance from the Sin of Laziness", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.8, reviews: 223, featured: false, bestseller: true, description: "A convicting and liberating message especially relevant for students navigating procrastination and purpose." },
  { id: "ztf-fruitfulness", title: "The Secret of Spiritual Fruitfulness", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.8, reviews: 189, featured: false, bestseller: false, description: "Discovering the keys to bearing lasting fruit in your spiritual life." },
  { id: "ztf-aggressiveness", title: "Spiritual Aggressiveness", author: ZTF, category: "discipleship", price: 200, studentPrice: 140, rating: 4.7, reviews: 156, featured: false, bestseller: false, description: "Taking the kingdom by force — understanding holy aggression in spiritual matters." },
  { id: "ztf-nobility", title: "Spiritual Nobility", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.7, reviews: 134, featured: false, bestseller: false, description: "Living with spiritual dignity, honour, and nobility as children of the King." },
  { id: "ztf-rest", title: "The Secret of Spiritual Rest", author: ZTF, category: "devotionals", price: 150, studentPrice: 105, rating: 4.8, reviews: 167, featured: false, bestseller: false, description: "Finding true rest in God amidst the pressures of life and studies." },
  { id: "ztf-dispositions", title: "Victorious Dispositions", author: ZTF, category: "inspiration", price: 150, studentPrice: 105, rating: 4.7, reviews: 145, featured: false, bestseller: false, description: "Cultivating the attitudes and dispositions that lead to victory in every area of life." },
  { id: "ztf-talent", title: "You Have Talent", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.7, reviews: 198, featured: false, bestseller: false, description: "Discovering, developing, and deploying the talents God has given you for His glory." },
  { id: "ztf-joy-belonging", title: "The Joy of Begging to Belong to the Lord Jesus", author: ZTF, category: "devotionals", price: 150, studentPrice: 105, rating: 4.8, reviews: 156, featured: false, bestseller: false, description: "The overwhelming joy of complete surrender and belonging to Jesus Christ." },
  { id: "ztf-school-truth", title: "The School of Truth", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.7, reviews: 134, featured: false, bestseller: false, description: "Learning in God's school of truth — principles for spiritual education." },
  { id: "ztf-laws-success", title: "The Laws of Spiritual Success", author: ZTF, category: "leadership", price: 120, studentPrice: 85, rating: 4.7, reviews: 156, featured: false, bestseller: false, description: "Timeless principles for achieving lasting success in God's kingdom." },
  { id: "ztf-roots", title: "Roots and Destinies", author: ZTF, category: "discipleship", price: 100, studentPrice: 70, rating: 4.7, reviews: 167, featured: false, bestseller: false, description: "Understanding your spiritual roots and the destiny God has prepared for you." },
  { id: "ztf-faith", title: "The Process of Faith", author: ZTF, category: "discipleship", price: 100, studentPrice: 70, rating: 4.8, reviews: 178, featured: false, bestseller: false, description: "Understanding how faith grows and operates in the life of a believer." },
  { id: "ztf-conscience", title: "The Believer's Conscience", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.7, reviews: 134, featured: false, bestseller: false, description: "The role of conscience in the Christian life and how to keep it clear before God." },
  { id: "ztf-restitution", title: "Restitution", author: ZTF, category: "discipleship", price: 120, studentPrice: 85, rating: 4.7, reviews: 123, featured: false, bestseller: false, description: "The biblical practice of restitution and its role in spiritual freedom." },

  // ─── FREEDOM & DELIVERANCE ───
  { id: "ztf-problems", title: "Facing Life's Problems Victoriously", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.7, reviews: 189, featured: false, bestseller: false, description: "Biblical strategies for overcoming life's challenges with faith and courage." },
  { id: "ztf-healing", title: "Inner Healing", author: ZTF, category: "inspiration", price: 100, studentPrice: 70, rating: 4.8, reviews: 201, featured: false, bestseller: false, description: "Finding healing for the wounds of the heart through God's restoring power." },
  { id: "ztf-adultery", title: "Freedom from the Sin of Adultery and Fornication", author: ZTF, category: "holiness", price: 150, studentPrice: 105, rating: 4.8, reviews: 178, featured: false, bestseller: false, description: "A direct and compassionate guide to finding freedom from sexual sin." },
  { id: "ztf-sin-death", title: "The Sin Before You Might Lead to Immediate Death", author: ZTF, category: "holiness", price: 150, studentPrice: 105, rating: 4.7, reviews: 156, featured: false, bestseller: false, description: "A sobering warning about the seriousness of sin and its consequences." },
  { id: "ztf-blessings", title: "Blessings and Curses", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.7, reviews: 167, featured: false, bestseller: false, description: "Understanding the spiritual dynamics of blessings and curses in the believer's life." },
  { id: "ztf-brokenness", title: "Brokenness", author: ZTF, category: "devotionals", price: 150, studentPrice: 105, rating: 4.9, reviews: 234, featured: false, bestseller: true, description: "The beauty and necessity of brokenness before God as the pathway to true power." },
  { id: "ztf-still-disciple", title: "Are You Still a Disciple of the Lord Jesus?", author: ZTF, category: "discipleship", price: 150, studentPrice: 105, rating: 4.8, reviews: 198, featured: false, bestseller: false, description: "A searching question for every believer — examining the state of your discipleship." },
  { id: "ztf-come-back", title: "Come Back Home, My Son, I Still Love You", author: ZTF, category: "inspiration", price: 120, studentPrice: 85, rating: 4.9, reviews: 245, featured: false, bestseller: true, description: "A tender message of God's unfailing love calling His children back home." },

  // ─── MARRIAGE & RELATIONSHIPS ───
  { id: "ztf-marriage-husband", title: "A Successful Marriage: The Husband's Making", author: ZTF, category: "relationships", price: 100, studentPrice: 70, rating: 4.7, reviews: 167, featured: false, bestseller: false, description: "God's blueprint for husbands to build successful, lasting marriages." },
  { id: "ztf-marriage-wife", title: "A Successful Marriage: The Wife's Making", author: ZTF, category: "relationships", price: 100, studentPrice: 70, rating: 4.7, reviews: 178, featured: false, bestseller: false, description: "God's design for wives to contribute to thriving, Christ-centred marriages." },
  { id: "ztf-women-glory", title: "Women of Glory", author: ZTF, category: "relationships", price: 100, studentPrice: 70, rating: 4.8, reviews: 189, featured: false, bestseller: false, description: "Celebrating and empowering women to walk in their God-given glory and purpose." },
  { id: "ztf-premarital", title: "Enjoying the Premarital Life", author: ZTF, category: "relationships", price: 120, studentPrice: 85, rating: 4.7, reviews: 198, featured: false, bestseller: false, description: "Living with purpose, purity, and joy during the single and premarital season." },
  { id: "ztf-married-life", title: "Enjoying the Married Life", author: ZTF, category: "relationships", price: 120, studentPrice: 85, rating: 4.7, reviews: 167, featured: false, bestseller: false, description: "Keys to a fulfilling, joyful married life rooted in God's Word." },
  { id: "ztf-divorce", title: "Divorce and Remarriage", author: ZTF, category: "relationships", price: 100, studentPrice: 70, rating: 4.5, reviews: 112, featured: false, bestseller: false, description: "A biblical examination of divorce and remarriage with compassion and truth." },
];

const CATEGORIES = [
  { id: "discipleship", label: "Discipleship", icon: "\u2720\uFE0F", color: "#8B6F47" },
  { id: "prayer", label: "Prayer & Worship", icon: "\uD83D\uDD4A\uFE0F", color: "#6B8F7B" },
  { id: "leadership", label: "Leadership", icon: "\uD83C\uDF1F", color: "#C4956A" },
  { id: "devotionals", label: "Devotionals", icon: "\uD83D\uDCD6", color: "#7B8F6B" },
  { id: "inspiration", label: "Inspiration", icon: "\u2728", color: "#8B7355" },
  { id: "missions", label: "Evangelism & Missions", icon: "\uD83C\uDF0D", color: "#6B7B8F" },
  { id: "relationships", label: "Marriage & Life", icon: "\uD83D\uDC9B", color: "#9B7B6B" },
  { id: "holiness", label: "Holiness & Freedom", icon: "\uD83D\uDD25", color: "#8F6B6B" },
];

const UNIVERSITIES = ["University of Cape Town","University of the Witwatersrand","Stellenbosch University","University of Pretoria","University of KwaZulu-Natal","University of Johannesburg","Rhodes University","University of the Free State","North-West University","Nelson Mandela University","University of the Western Cape","University of South Africa","Cape Peninsula University of Technology","Durban University of Technology","Tshwane University of Technology","Vaal University of Technology","Central University of Technology","Mangosuthu University of Technology","Walter Sisulu University","University of Limpopo","University of Venda","University of Zululand","University of Fort Hare","Sefako Makgatho Health Sciences University","Sol Plaatje University","University of Mpumalanga"];

const COVERS = [
  { bg: "#2C1810", accent: "#D4A574" }, { bg: "#1A2A3A", accent: "#6B8FAF" },
  { bg: "#1A3A2A", accent: "#7B8F6B" }, { bg: "#3A2A1A", accent: "#C4956A" },
  { bg: "#2A1A3A", accent: "#8B6BAF" }, { bg: "#3A1A1A", accent: "#AF6B6B" },
  { bg: "#1A3A3A", accent: "#6BAFAF" }, { bg: "#2A3A1A", accent: "#8BAF6B" },
  { bg: "#3A2A2A", accent: "#AF8B6B" }, { bg: "#1A1A3A", accent: "#6B6BAF" },
  { bg: "#2A2A1A", accent: "#9B956B" }, { bg: "#1A2A2A", accent: "#6B9B9B" },
];

const gc = (id) => { let h = 0; for (let i = 0; i < id.length; i++) h = ((h << 5) - h) + id.charCodeAt(i); return COVERS[Math.abs(h) % COVERS.length]; };

const loadData = async () => { try { const r = localStorage.getItem("cph-books-v2"); return r ? JSON.parse(r) : null; } catch { return null; } };
const saveData = async (b) => { try { localStorage.setItem("cph-books-v2", JSON.stringify(b)); } catch (e) { console.error(e); } };

const Stars = ({ r }) => (
  <span style={{ display: "inline-flex", gap: "1px", alignItems: "center" }}>
    {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= Math.floor(r) ? "#C4956A" : "#DDD", fontSize: "11px" }}>{"\u2605"}</span>)}
    <span style={{ fontSize: "11px", color: "#8B7B6B", marginLeft: "4px", fontFamily: "var(--f)" }}>{r}</span>
  </span>
);

const Card = ({ book, onAdd, onView, i }) => {
  const [h, setH] = useState(false);
  const c = gc(book.id), d = Math.round((1 - book.studentPrice / book.price) * 100);
  return (
    <div onClick={() => onView(book)} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ cursor: "pointer", borderRadius: "12px", overflow: "hidden", background: "#FFF", opacity: 0, animation: `fu .5s ease ${i * .04}s forwards`, transform: h ? "translateY(-4px)" : "none", transition: "transform .3s,box-shadow .3s", boxShadow: h ? "0 12px 36px rgba(44,24,16,.14)" : "0 2px 10px rgba(44,24,16,.05)" }}>
      <div style={{ height: "190px", background: `linear-gradient(135deg,${c.bg},${c.bg}DD)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {book.bestseller && <div style={{ position: "absolute", top: 10, left: 10, background: "#C4956A", color: "#FFF", fontSize: "8px", fontFamily: "var(--s)", fontWeight: 700, padding: "3px 8px", borderRadius: "20px", letterSpacing: "1px", textTransform: "uppercase" }}>Bestseller</div>}
        <div style={{ width: "76px", height: "110px", background: `${c.accent}18`, border: `1px solid ${c.accent}33`, borderRadius: "3px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "8px", textAlign: "center", transform: h ? "scale(1.05)" : "scale(1)", transition: "transform .3s" }}>
          <div style={{ fontSize: "7px", color: "#FFF6", fontFamily: "var(--s)", letterSpacing: "1.5px", marginBottom: "3px" }}>CPH</div>
          <div style={{ fontSize: "9px", color: "#FFFE", fontFamily: "var(--f)", fontWeight: 600, lineHeight: 1.25 }}>{book.title}</div>
        </div>
      </div>
      <div style={{ padding: "12px" }}>
        <h3 style={{ fontFamily: "var(--f)", fontSize: "13px", fontWeight: 600, color: "#2C1810", margin: 0, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.title}</h3>
        <p style={{ fontFamily: "var(--s)", fontSize: "10px", color: "#8B7B6B", margin: "3px 0 5px" }}>{book.author}</p>
        <Stars r={book.rating} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "8px" }}>
          <div>
            <span style={{ fontFamily: "var(--f)", fontSize: "16px", fontWeight: 700, color: "#2C1810" }}>R{book.studentPrice}</span>
            <span style={{ fontSize: "10px", color: "#BBB", textDecoration: "line-through", marginLeft: "4px" }}>R{book.price}</span>
            {d > 0 && <span style={{ fontSize: "8px", fontFamily: "var(--s)", fontWeight: 600, color: "#6B8F6B", background: "#6B8F6B14", padding: "2px 4px", borderRadius: "6px", marginLeft: "4px" }}>-{d}%</span>}
          </div>
          <button onClick={e => { e.stopPropagation(); onAdd(book); }}
            style={{ width: "28px", height: "28px", borderRadius: "50%", border: "none", background: "#2C1810", color: "#FFF", fontSize: "15px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .2s" }}
            onMouseEnter={e => e.target.style.background = "#C4956A"} onMouseLeave={e => e.target.style.background = "#2C1810"}>+</button>
        </div>
      </div>
    </div>
  );
};

const Admin = ({ books, onSave, onClose }) => {
  const [list, setList] = useState(books);
  const [ed, setEd] = useState(null);
  const [q, setQ] = useState("");
  const empty = { title: "", author: ZTF, category: "discipleship", price: "", studentPrice: "", description: "", bestseller: false, featured: false, rating: "4.5", reviews: "0" };
  const [form, setForm] = useState(empty);
  const fl = list.filter(b => b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase()));
  const del = id => { const n = list.filter(b => b.id !== id); setList(n); onSave(n); };
  const save = () => {
    const e = { ...form, price: Number(form.price), studentPrice: Number(form.studentPrice), rating: Number(form.rating), reviews: Number(form.reviews) };
    let n; if (ed === "new") { e.id = "b-" + Date.now(); n = [e, ...list]; } else { n = list.map(b => b.id === ed ? { ...b, ...e } : b); }
    setList(n); onSave(n); setEd(null);
  };
  const is = { width: "100%", padding: "10px 12px", border: "1px solid #E0D8CE", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "13px", color: "#2C1810", background: "#FDFAF6" };
  const ls = { fontFamily: "var(--s)", fontSize: "10px", fontWeight: 600, color: "#8B7B6B", letterSpacing: ".5px", textTransform: "uppercase", display: "block", marginBottom: "4px", marginTop: "12px" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(44,24,16,.5)", backdropFilter: "blur(6px)", zIndex: 1100, display: "flex", justifyContent: "center", alignItems: "start", padding: "20px", overflow: "auto", animation: "fi .25s ease" }}>
      <div style={{ background: "#FDFAF6", borderRadius: "20px", maxWidth: "700px", width: "100%", margin: "20px 0", boxShadow: "0 24px 80px rgba(44,24,16,.25)", animation: "su .35s ease" }}>
        <div style={{ padding: "22px 26px", borderBottom: "1px solid #F0E8DE", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontFamily: "var(--f)", fontSize: "20px", fontWeight: 700, color: "#2C1810", margin: 0 }}>Admin Panel</h2>
            <p style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#8B7B6B", margin: "2px 0 0" }}>{list.length} books in catalog</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#8B7B6B" }}>{"\u2715"}</button>
        </div>
        {ed ? (
          <div style={{ padding: "18px 26px 26px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
              <h3 style={{ fontFamily: "var(--f)", fontSize: "17px", color: "#2C1810" }}>{ed === "new" ? "Add New Book" : "Edit Book"}</h3>
              <button onClick={() => setEd(null)} style={{ background: "none", border: "1px solid #E0D8CE", borderRadius: "8px", padding: "5px 12px", fontFamily: "var(--s)", fontSize: "11px", color: "#8B7B6B", cursor: "pointer" }}>{"\u2190"} Back</button>
            </div>
            <label style={ls}>Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={is} placeholder="e.g. The Way of Life" />
            <label style={ls}>Author *</label><input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} style={is} />
            <label style={ls}>Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ ...is, cursor: "pointer" }}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div><label style={ls}>Price (R)</label><input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={is} /></div>
              <div><label style={ls}>Student Price (R)</label><input type="number" value={form.studentPrice} onChange={e => setForm({ ...form, studentPrice: e.target.value })} style={is} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div><label style={ls}>Rating</label><input type="number" step="0.1" min="1" max="5" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} style={is} /></div>
              <div><label style={ls}>Reviews</label><input type="number" value={form.reviews} onChange={e => setForm({ ...form, reviews: e.target.value })} style={is} /></div>
            </div>
            <label style={ls}>Description</label><textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} style={{ ...is, resize: "vertical" }} />
            <div style={{ display: "flex", gap: "16px", marginTop: "12px" }}>
              <label style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#2C1810", display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}><input type="checkbox" checked={form.bestseller} onChange={e => setForm({ ...form, bestseller: e.target.checked })} /> Bestseller</label>
              <label style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#2C1810", display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}><input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
            </div>
            <button onClick={save} disabled={!form.title || !form.author || !form.price || !form.studentPrice}
              style={{ width: "100%", padding: "13px", marginTop: "18px", background: form.title && form.price ? "#2C1810" : "#CCC", color: "#FFF", border: "none", borderRadius: "12px", fontFamily: "var(--s)", fontSize: "13px", fontWeight: 600, cursor: form.title ? "pointer" : "default" }}>
              {ed === "new" ? "Add Book" : "Save Changes"}
            </button>
          </div>
        ) : (
          <div style={{ padding: "18px 26px 26px" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search books..." style={{ ...is, flex: 1 }} />
              <button onClick={() => { setForm(empty); setEd("new"); }} style={{ padding: "10px 18px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>+ Add</button>
            </div>
            <div style={{ maxHeight: "420px", overflow: "auto" }}>
              {fl.map((b, i) => (
                <div key={b.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderBottom: i < fl.length - 1 ? "1px solid #F0E8DE" : "none" }}>
                  <div style={{ width: "34px", height: "48px", borderRadius: "3px", background: `linear-gradient(135deg,${gc(b.id).bg},${gc(b.id).bg}CC)`, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--f)", fontSize: "12px", fontWeight: 600, color: "#2C1810", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{b.title}</div>
                    <div style={{ fontFamily: "var(--s)", fontSize: "10px", color: "#8B7B6B" }}>R{b.price} {"\u2192"} R{b.studentPrice}</div>
                  </div>
                  <div style={{ display: "flex", gap: "4px", flexShrink: 0 }}>
                    <button onClick={() => { setForm({ ...b, price: String(b.price), studentPrice: String(b.studentPrice), rating: String(b.rating), reviews: String(b.reviews) }); setEd(b.id); }} style={{ background: "none", border: "1px solid #E0D8CE", borderRadius: "5px", padding: "3px 8px", fontSize: "10px", fontFamily: "var(--s)", color: "#2C1810", cursor: "pointer" }}>Edit</button>
                    <button onClick={() => del(b.id)} style={{ background: "none", border: "1px solid #E0D8CE", borderRadius: "5px", padding: "3px 8px", fontSize: "10px", fontFamily: "var(--s)", color: "#AF6B6B", cursor: "pointer" }}>{"\u2715"}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [books, setBooks] = useState(DEFAULT_BOOKS);
  const [pg, setPg] = useState("home");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [vb, setVb] = useState(null);
  const [toast, setToast] = useState(null);
  const [done, setDone] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [uni, setUni] = useState("");

  useEffect(() => { (async () => { const s = await loadData(); if (s?.length) setBooks(s); else await saveData(DEFAULT_BOOKS); })(); }, []);
  const sv = async u => { setBooks(u); await saveData(u); };
  const add = b => {
    setCart(p => { const x = p.find(i => i.id === b.id); return x ? p.map(i => i.id === b.id ? { ...i, qty: i.qty + 1 } : i) : [...p, { ...b, qty: 1 }]; });
    setToast(b.title); setTimeout(() => setToast(null), 2200);
  };

  const fil = books.filter(b => {
    const ms = !q || b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase());
    return ms && (!cat || b.category === cat);
  });
  const cc = cart.reduce((s, i) => s + i.qty, 0);
  const ct = cart.reduce((s, i) => s + i.studentPrice * i.qty, 0);
  const cs = cart.reduce((s, i) => s + (i.price - i.studentPrice) * i.qty, 0);
  const feat = books.filter(b => b.featured);
  const best = books.filter(b => b.bestseller);

  return (
    <div style={{ fontFamily: "var(--s)", background: "#FDFAF6", minHeight: "100vh", color: "#2C1810" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        :root{--f:'Lora',serif;--s:'DM Sans',sans-serif}
        @keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fi{from{opacity:0}to{opacity:1}}
        @keyframes su{from{transform:translateY(24px);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes sr{from{transform:translateX(100%)}to{transform:translateX(0)}}
        @keyframes pl{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#D4A57444;border-radius:3px}
        input:focus,select:focus,textarea:focus{outline:none;border-color:#C4956A!important}
      `}</style>

      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(253,250,246,.93)", backdropFilter: "blur(20px)", borderBottom: "1px solid #F0E8DE", padding: "0 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }} onClick={() => { setPg("home"); setCat(null); setQ(""); }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "7px", background: "linear-gradient(135deg,#2C1810,#4A3020)", display: "flex", alignItems: "center", justifyContent: "center", color: "#C4956A", fontFamily: "var(--f)", fontSize: "14px", fontWeight: 700 }}>C</div>
            <div><div style={{ fontFamily: "var(--f)", fontSize: "13px", fontWeight: 700, color: "#2C1810", lineHeight: 1.1 }}>Christian Publishing</div><div style={{ fontFamily: "var(--s)", fontSize: "8px", color: "#8B7B6B", letterSpacing: "2px", textTransform: "uppercase" }}>House</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
            {["home","books","community"].map(p => (
              <button key={p} onClick={() => { setPg(p); if (p !== "books") { setCat(null); setQ(""); } }}
                style={{ background: pg === p ? "#2C181010" : "none", border: "none", padding: "6px 11px", borderRadius: "7px", cursor: "pointer", fontFamily: "var(--s)", fontSize: "11px", fontWeight: pg === p ? 600 : 400, color: pg === p ? "#2C1810" : "#8B7B6B", textTransform: "capitalize" }}>{p}</button>
            ))}
            <button onClick={() => setAdmin(true)} style={{ background: "none", border: "1px solid #E0D8CE", padding: "5px 9px", borderRadius: "7px", cursor: "pointer", fontFamily: "var(--s)", fontSize: "10px", fontWeight: 600, color: "#8B7B6B", marginLeft: "3px" }}>Admin</button>
            <button onClick={() => setShowCart(true)} style={{ position: "relative", background: "none", border: "none", padding: "6px 8px", cursor: "pointer", fontSize: "17px" }}>
              {"\uD83D\uDED2"}{cc > 0 && <span style={{ position: "absolute", top: 0, right: 2, background: "#C4956A", color: "#FFF", width: "15px", height: "15px", borderRadius: "50%", fontSize: "8px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--s)", animation: "pl .3s" }}>{cc}</span>}
            </button>
          </div>
        </div>
      </nav>

      {toast && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#2C1810", color: "#FFF", padding: "9px 20px", borderRadius: "10px", fontSize: "11px", fontFamily: "var(--s)", zIndex: 1200, boxShadow: "0 8px 24px rgba(44,24,16,.3)", animation: "su .3s" }}>{"\u2713"} "{toast}" added</div>}

      {done && (
        <div onClick={() => setDone(false)} style={{ position: "fixed", inset: 0, background: "rgba(44,24,16,.55)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", animation: "fi .25s" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#FFF", borderRadius: "20px", padding: "44px 32px", textAlign: "center", maxWidth: "400px", animation: "su .35s" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>{"\uD83C\uDF89"}</div>
            <h2 style={{ fontFamily: "var(--f)", fontSize: "20px", color: "#2C1810", marginBottom: "6px" }}>Order Confirmed!</h2>
            <p style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#8B7B6B", lineHeight: 1.6 }}>Thank you for your purchase. Keep growing in faith!</p>
            <button onClick={() => { setDone(false); setPg("home"); }} style={{ marginTop: "18px", padding: "11px 26px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Continue Browsing</button>
          </div>
        </div>
      )}

      {showCart && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(44,24,16,.4)", backdropFilter: "blur(5px)", zIndex: 1001, display: "flex", justifyContent: "flex-end", animation: "fi .2s" }} onClick={() => setShowCart(false)}>
          <div onClick={e => e.stopPropagation()} style={{ width: "360px", maxWidth: "88vw", height: "100%", background: "#FDFAF6", boxShadow: "-6px 0 36px rgba(44,24,16,.18)", display: "flex", flexDirection: "column", animation: "sr .3s" }}>
            <div style={{ padding: "20px", borderBottom: "1px solid #F0E8DE", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h2 style={{ fontFamily: "var(--f)", fontSize: "17px", color: "#2C1810", margin: 0 }}>Cart ({cc})</h2>
              <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", fontSize: "17px", cursor: "pointer", color: "#8B7B6B" }}>{"\u2715"}</button>
            </div>
            <div style={{ flex: 1, overflow: "auto", padding: "12px 20px" }}>
              {cart.length === 0 ? <div style={{ textAlign: "center", padding: "40px 12px" }}><div style={{ fontSize: "36px", marginBottom: "10px" }}>{"\uD83D\uDCDA"}</div><p style={{ fontFamily: "var(--f)", fontSize: "14px", color: "#8B7B6B" }}>Your cart is empty</p></div>
              : cart.map(it => { const c = gc(it.id); return (
                <div key={it.id} style={{ display: "flex", gap: "9px", padding: "10px 0", borderBottom: "1px solid #F0E8DE" }}>
                  <div style={{ width: "40px", height: "56px", borderRadius: "3px", background: `linear-gradient(135deg,${c.bg},${c.bg}CC)`, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: "var(--f)", fontSize: "11px", fontWeight: 600, color: "#2C1810", margin: 0 }}>{it.title}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "4px" }}>
                      <span style={{ fontFamily: "var(--f)", fontSize: "12px", fontWeight: 700, color: "#2C1810" }}>R{it.studentPrice} {"\u00D7"} {it.qty}</span>
                      <button onClick={() => setCart(p => p.filter(x => x.id !== it.id))} style={{ background: "none", border: "1px solid #E0D8CE", borderRadius: "4px", padding: "2px 6px", fontSize: "9px", color: "#8B7B6B", cursor: "pointer", fontFamily: "var(--s)" }}>Remove</button>
                    </div>
                  </div>
                </div>
              ); })}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "16px 20px", borderTop: "1px solid #F0E8DE", background: "#FFF" }}>
                {cs > 0 && <div style={{ background: "#6B8F6B10", borderRadius: "8px", padding: "7px 10px", marginBottom: "10px", fontFamily: "var(--s)", fontSize: "10px", color: "#6B8F6B", fontWeight: 600 }}>{"\uD83C\uDF93"} Student discount saves you R{cs}!</div>}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#8B7B6B" }}>Total</span>
                  <span style={{ fontFamily: "var(--f)", fontSize: "19px", fontWeight: 700, color: "#2C1810" }}>R{ct}</span>
                </div>
                <button onClick={() => { setCart([]); setShowCart(false); setDone(true); }} style={{ width: "100%", padding: "12px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Secure Checkout</button>
                <p style={{ fontFamily: "var(--s)", fontSize: "8px", color: "#BBB", textAlign: "center", marginTop: "6px" }}>{"\uD83D\uDD12"} PayFast / EFT / Card accepted</p>
              </div>
            )}
          </div>
        </div>
      )}

      {vb && (
        <div onClick={() => setVb(null)} style={{ position: "fixed", inset: 0, background: "rgba(44,24,16,.55)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", animation: "fi .25s" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#FFF", borderRadius: "20px", maxWidth: "500px", width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px rgba(44,24,16,.3)", animation: "su .35s" }}>
            {(() => { const c = gc(vb.id), d = Math.round((1 - vb.studentPrice / vb.price) * 100); return (<>
              <div style={{ height: "200px", background: `linear-gradient(135deg,${c.bg},${c.bg}CC)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <button onClick={() => setVb(null)} style={{ position: "absolute", top: 12, right: 12, width: "30px", height: "30px", borderRadius: "50%", border: "none", background: "rgba(255,255,255,.12)", color: "#FFF", fontSize: "14px", cursor: "pointer" }}>{"\u2715"}</button>
                <div style={{ width: "90px", height: "130px", background: `${c.accent}18`, border: `1px solid ${c.accent}33`, borderRadius: "4px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "8px", color: "#FFF7", fontFamily: "var(--s)", letterSpacing: "1.5px", marginBottom: "5px" }}>CPH</div>
                  <div style={{ fontSize: "11px", color: "#FFFE", fontFamily: "var(--f)", fontWeight: 600, lineHeight: 1.3 }}>{vb.title}</div>
                </div>
              </div>
              <div style={{ padding: "22px" }}>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "4px" }}>
                  <span style={{ fontSize: "8px", fontFamily: "var(--s)", fontWeight: 600, color: "#C4956A", background: "#C4956A14", padding: "3px 7px", borderRadius: "12px", textTransform: "uppercase", letterSpacing: ".7px" }}>{CATEGORIES.find(c => c.id === vb.category)?.label || vb.category}</span>
                  {vb.bestseller && <span style={{ fontSize: "8px", fontFamily: "var(--s)", fontWeight: 600, color: "#6B8F6B", background: "#6B8F6B14", padding: "3px 7px", borderRadius: "12px" }}>{"\u2B50"} Bestseller</span>}
                </div>
                <h2 style={{ fontFamily: "var(--f)", fontSize: "20px", fontWeight: 700, color: "#2C1810", margin: "5px 0 2px" }}>{vb.title}</h2>
                <p style={{ fontFamily: "var(--s)", fontSize: "12px", color: "#8B7B6B", margin: "0 0 8px" }}>by {vb.author}</p>
                <Stars r={vb.rating} /><span style={{ fontSize: "10px", color: "#AAA", fontFamily: "var(--s)", marginLeft: "5px" }}>{vb.reviews} reviews</span>
                <p style={{ fontFamily: "var(--f)", fontSize: "13px", color: "#5A4A3A", lineHeight: 1.7, margin: "12px 0" }}>{vb.description}</p>
                <div><span style={{ fontFamily: "var(--f)", fontSize: "24px", fontWeight: 700, color: "#2C1810" }}>R{vb.studentPrice}</span><span style={{ fontSize: "12px", color: "#BBB", textDecoration: "line-through", marginLeft: "6px" }}>R{vb.price}</span>{d > 0 && <span style={{ fontSize: "10px", fontFamily: "var(--s)", fontWeight: 600, color: "#6B8F6B", marginLeft: "6px" }}>Save {d}%</span>}</div>
                <button onClick={() => { add(vb); setVb(null); }} style={{ width: "100%", padding: "12px", marginTop: "12px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Add to Cart</button>
              </div>
            </>); })()}
          </div>
        </div>
      )}

      {admin && <Admin books={books} onSave={sv} onClose={() => setAdmin(false)} />}

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

        {pg === "home" && <>
          <section style={{ padding: "48px 0 32px", animation: "fu .6s" }}>
            <div style={{ maxWidth: "560px" }}>
              <div style={{ fontFamily: "var(--s)", fontSize: "9px", fontWeight: 600, color: "#C4956A", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px" }}>Faith {"\u00B7"} Knowledge {"\u00B7"} Community</div>
              <h1 style={{ fontFamily: "var(--f)", fontSize: "clamp(28px,5vw,46px)", fontWeight: 700, color: "#2C1810", lineHeight: 1.15, marginBottom: "16px" }}>Grow your faith<br /><span style={{ color: "#C4956A" }}>while you study.</span></h1>
              <p style={{ fontFamily: "var(--f)", fontSize: "14px", color: "#6B5B4B", lineHeight: 1.7, marginBottom: "22px" }}>Featuring the complete works of <strong>Professor Zacharias Tanee Fomum</strong> — {books.length} affordable books for students across all 26 South African universities.</p>
              <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
                <button onClick={() => setPg("books")} style={{ padding: "12px 24px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Browse All {books.length} Books {"\u2192"}</button>
                <select value={uni} onChange={e => setUni(e.target.value)} style={{ padding: "12px 28px 12px 12px", border: "1px solid #E0D8CE", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "11px", color: uni ? "#2C1810" : "#AAA", background: "#FFF", cursor: "pointer", minWidth: "190px" }}>
                  <option value="">Select your university</option>{UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>
          </section>

          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "10px", padding: "12px 0 30px" }}>
            {[{ n: "26", l: "Universities", i: "\uD83C\uDF93" }, { n: String(books.length), l: "Books Available", i: "\uD83D\uDCDA" }, { n: "30%", l: "Student Savings", i: "\uD83D\uDCB0" }, { n: "12K+", l: "Student Readers", i: "\uD83D\uDE4F" }].map((s, i) => (
              <div key={i} style={{ background: "#FFF", borderRadius: "10px", padding: "16px", border: "1px solid #F0E8DE", textAlign: "center", opacity: 0, animation: `fu .4s ease ${.1 + i * .07}s forwards` }}>
                <div style={{ fontSize: "20px", marginBottom: "4px" }}>{s.i}</div>
                <div style={{ fontFamily: "var(--f)", fontSize: "20px", fontWeight: 700, color: "#2C1810" }}>{s.n}</div>
                <div style={{ fontFamily: "var(--s)", fontSize: "10px", color: "#8B7B6B" }}>{s.l}</div>
              </div>
            ))}
          </section>

          {feat.length > 0 && <section style={{ padding: "12px 0 30px" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "14px" }}>
              <div><h2 style={{ fontFamily: "var(--f)", fontSize: "19px", fontWeight: 700, color: "#2C1810" }}>Featured: The Way Series</h2><p style={{ fontFamily: "var(--s)", fontSize: "11px", color: "#8B7B6B", marginTop: "2px" }}>by Prof. Zacharias Tanee Fomum</p></div>
              <button onClick={() => { setPg("books"); setQ("Way"); }} style={{ background: "none", border: "none", fontFamily: "var(--s)", fontSize: "11px", color: "#C4956A", fontWeight: 600, cursor: "pointer" }}>View All {"\u2192"}</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: "14px" }}>
              {feat.slice(0, 5).map((b, i) => <Card key={b.id} book={b} onAdd={add} onView={setVb} i={i} />)}
            </div>
          </section>}

          <section style={{ padding: "12px 0 30px" }}>
            <h2 style={{ fontFamily: "var(--f)", fontSize: "19px", fontWeight: 700, color: "#2C1810", marginBottom: "14px" }}>Browse by Category</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: "8px" }}>
              {CATEGORIES.map((c, i) => {
                const count = books.filter(b => b.category === c.id).length;
                return (
                <button key={c.id} onClick={() => { setCat(c.id); setPg("books"); }}
                  style={{ background: "#FFF", border: "1px solid #F0E8DE", borderRadius: "10px", padding: "14px 10px", cursor: "pointer", textAlign: "center", transition: "all .2s", opacity: 0, animation: `fu .4s ease ${i * .05}s forwards` }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#F0E8DE"; e.currentTarget.style.transform = "none"; }}>
                  <div style={{ fontSize: "22px", marginBottom: "4px" }}>{c.icon}</div>
                  <div style={{ fontFamily: "var(--s)", fontSize: "11px", fontWeight: 600, color: "#2C1810" }}>{c.label}</div>
                  <div style={{ fontFamily: "var(--s)", fontSize: "9px", color: "#AAA", marginTop: "2px" }}>{count} books</div>
                </button>
              ); })}
            </div>
          </section>

          {best.length > 0 && <section style={{ padding: "12px 0 30px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
              <h2 style={{ fontFamily: "var(--f)", fontSize: "19px", fontWeight: 700, color: "#2C1810" }}>Bestsellers</h2>
              <button onClick={() => setPg("books")} style={{ background: "none", border: "none", fontFamily: "var(--s)", fontSize: "11px", color: "#C4956A", fontWeight: 600, cursor: "pointer" }}>View All {"\u2192"}</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: "14px" }}>
              {best.slice(0, 5).map((b, i) => <Card key={b.id} book={b} onAdd={add} onView={setVb} i={i} />)}
            </div>
          </section>}

          <section style={{ background: "linear-gradient(135deg,#2C1810,#4A3020)", borderRadius: "16px", padding: "40px 28px", marginBottom: "32px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -30, top: -30, width: "160px", height: "160px", background: "radial-gradient(circle,#C4956A18,transparent 70%)", borderRadius: "50%" }} />
            <h2 style={{ fontFamily: "var(--f)", fontSize: "22px", fontWeight: 700, color: "#FFF", marginBottom: "8px", position: "relative" }}>Campus Representative?</h2>
            <p style={{ fontFamily: "var(--f)", fontSize: "13px", color: "#FFF9", lineHeight: 1.7, maxWidth: "460px", marginBottom: "18px" }}>Join our mission. Get exclusive bulk pricing and campus-specific promotions for your fellowship or student ministry.</p>
            <button style={{ padding: "10px 22px", background: "#C4956A", color: "#2C1810", border: "none", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Get Involved {"\u2192"}</button>
          </section>
        </>}

        {pg === "books" && <section style={{ padding: "24px 0 44px" }}>
          <h1 style={{ fontFamily: "var(--f)", fontSize: "24px", fontWeight: 700, color: "#2C1810", marginBottom: "12px" }}>Our Collection</h1>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center", marginBottom: "12px" }}>
            <div style={{ position: "relative", flex: 1, minWidth: "180px" }}>
              <input type="text" placeholder="Search books or authors..." value={q} onChange={e => setQ(e.target.value)} style={{ width: "100%", padding: "10px 12px 10px 32px", border: "1px solid #E0D8CE", borderRadius: "10px", fontFamily: "var(--s)", fontSize: "12px", background: "#FFF", color: "#2C1810" }} />
              <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: "13px", opacity: .35 }}>{"\uD83D\uDD0D"}</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "16px" }}>
            <button onClick={() => setCat(null)} style={{ padding: "6px 11px", borderRadius: "16px", border: "1px solid", borderColor: !cat ? "#2C1810" : "#E0D8CE", background: !cat ? "#2C1810" : "#FFF", color: !cat ? "#FFF" : "#8B7B6B", fontFamily: "var(--s)", fontSize: "10px", fontWeight: 500, cursor: "pointer" }}>All ({books.length})</button>
            {CATEGORIES.map(c => { const n = books.filter(b => b.category === c.id).length; return n > 0 ? (
              <button key={c.id} onClick={() => setCat(cat === c.id ? null : c.id)} style={{ padding: "6px 11px", borderRadius: "16px", border: "1px solid", borderColor: cat === c.id ? "#2C1810" : "#E0D8CE", background: cat === c.id ? "#2C1810" : "#FFF", color: cat === c.id ? "#FFF" : "#8B7B6B", fontFamily: "var(--s)", fontSize: "10px", fontWeight: 500, cursor: "pointer" }}>{c.icon} {c.label} ({n})</button>
            ) : null; })}
          </div>
          <p style={{ fontFamily: "var(--s)", fontSize: "11px", color: "#8B7B6B", marginBottom: "12px" }}>{fil.length} book{fil.length !== 1 ? "s" : ""}</p>
          {fil.length === 0 ? <div style={{ textAlign: "center", padding: "44px 12px" }}><div style={{ fontSize: "36px", marginBottom: "10px" }}>{"\uD83D\uDCED"}</div><p style={{ fontFamily: "var(--f)", fontSize: "15px", color: "#8B7B6B" }}>No books found</p></div>
          : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: "14px" }}>{fil.map((b, i) => <Card key={b.id} book={b} onAdd={add} onView={setVb} i={i} />)}</div>}
        </section>}

        {pg === "community" && <section style={{ padding: "24px 0 44px", maxWidth: "600px" }}>
          <h1 style={{ fontFamily: "var(--f)", fontSize: "24px", fontWeight: 700, color: "#2C1810", marginBottom: "4px" }}>Community</h1>
          <p style={{ fontFamily: "var(--f)", fontSize: "13px", color: "#8B7B6B", lineHeight: 1.6, marginBottom: "16px" }}>Connect with fellow students. Share what you're reading and grow together.</p>
          <div style={{ background: "#FFF", borderRadius: "12px", padding: "16px", border: "1px solid #F0E8DE", marginBottom: "14px" }}>
            <textarea placeholder="Share a thought, question, or book recommendation..." style={{ width: "100%", border: "none", resize: "none", height: "60px", fontFamily: "var(--f)", fontSize: "12px", color: "#2C1810", background: "transparent", lineHeight: 1.6 }} />
            <div style={{ display: "flex", justifyContent: "flex-end" }}><button style={{ padding: "6px 16px", background: "#2C1810", color: "#FFF", border: "none", borderRadius: "7px", fontFamily: "var(--s)", fontSize: "10px", fontWeight: 600, cursor: "pointer" }}>Post</button></div>
          </div>
          {[
            { u: "Thabo M.", uni: "Wits", t: "The Way of Life changed my walk completely. Anyone doing a study group on it?", time: "2h", l: 18, r: 7 },
            { u: "Naledi K.", uni: "UCT", t: "Just finished The Way of Obedience — so convicting and freeing at the same time.", time: "5h", l: 12, r: 4 },
            { u: "Sipho D.", uni: "UP", t: "The Practice of Intercession transformed my prayer life this semester!", time: "1d", l: 26, r: 9 },
            { u: "Amahle N.", uni: "UKZN", t: "Deliverance from the Sin of Laziness is a must-read for every student. Prof. Fomum speaks directly to our struggles.", time: "2d", l: 31, r: 12 },
          ].map((d, i) => (
            <div key={i} style={{ background: "#FFF", borderRadius: "12px", padding: "16px", border: "1px solid #F0E8DE", marginBottom: "10px", opacity: 0, animation: `fu .4s ease ${i * .08}s forwards` }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "7px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: `linear-gradient(135deg,${["#C4956A","#6B8F6B","#6B7B8F","#8B6BAF"][i]},${["#B4856A","#5B7F5B","#5B6B7F","#7B5B9F"][i]})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFF", fontFamily: "var(--s)", fontSize: "10px", fontWeight: 600 }}>{d.u[0]}</div>
                <span style={{ fontFamily: "var(--s)", fontSize: "11px", fontWeight: 600, color: "#2C1810" }}>{d.u}</span><span style={{ fontFamily: "var(--s)", fontSize: "9px", color: "#BBB" }}>{d.uni} {"\u00B7"} {d.time}</span>
              </div>
              <p style={{ fontFamily: "var(--f)", fontSize: "12px", color: "#4A3A2A", lineHeight: 1.6, margin: "0 0 8px" }}>{d.t}</p>
              <div style={{ display: "flex", gap: "12px" }}>
                <span style={{ fontFamily: "var(--s)", fontSize: "10px", color: "#8B7B6B", cursor: "pointer" }}>{"\u2661"} {d.l}</span>
                <span style={{ fontFamily: "var(--s)", fontSize: "10px", color: "#8B7B6B", cursor: "pointer" }}>{"\uD83D\uDCAC"} {d.r}</span>
              </div>
            </div>
          ))}
        </section>}
      </div>

      <footer style={{ background: "#2C1810", padding: "32px 20px 16px", marginTop: "12px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "24px", marginBottom: "24px" }}>
            <div>
              <div style={{ fontFamily: "var(--f)", fontSize: "15px", fontWeight: 700, color: "#FFF", marginBottom: "5px" }}>Christian Publishing House</div>
              <p style={{ fontFamily: "var(--f)", fontSize: "11px", color: "#FFF8", lineHeight: 1.6, maxWidth: "260px" }}>Empowering SA students to deepen their faith through the works of Prof. Z.T. Fomum and other great Christian authors.</p>
            </div>
            <div style={{ display: "flex", gap: "36px", flexWrap: "wrap" }}>
              {[["Explore",["Books","Categories","Bestsellers"]], ["Support",["Help Centre","Delivery","Contact"]]].map(([t, items]) => (
                <div key={t}><div style={{ fontFamily: "var(--s)", fontSize: "8px", fontWeight: 600, color: "#C4956A", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>{t}</div>{items.map(l => <div key={l} style={{ fontFamily: "var(--s)", fontSize: "11px", color: "#FFF9", marginBottom: "5px", cursor: "pointer" }}>{l}</div>)}</div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid #FFFFFF10", paddingTop: "14px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
            <span style={{ fontFamily: "var(--s)", fontSize: "9px", color: "#FFF4" }}>{"\u00A9"} 2026 Christian Publishing House</span>
            <span style={{ fontFamily: "var(--s)", fontSize: "9px", color: "#FFF4" }}>{"\uD83C\uDDFF\uD83C\uDDE6"} Made with love for SA students</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
