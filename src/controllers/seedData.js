export const blogPostSeed = [
  {
    title: "How Frenvi is Revolutionizing Hourly Work",
    excerpt: "Discover how our platform is connecting talented individuals with flexible work opportunities in Hyderabad.",
    content: `Frenvi has been making waves in the gig economy since our launch in November 2023. Our platform is designed to bridge the gap between skilled workers and businesses that need flexible, on-demand talent.

Our innovative approach focuses on three core pillars: instant payouts, flexible scheduling, and skill-based matching. We've helped over 10,000 workers find meaningful employment while enabling businesses to access quality talent without long-term commitments.

What sets us apart is our commitment to fair pay and transparent processes. Every worker on our platform receives competitive hourly rates, and businesses get access to pre-vetted professionals who are ready to work immediately.

As we continue to grow, we're expanding to new cities and industries, bringing our vision of democratizing work opportunities to more people every day.`,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop",
    category: "Company",
    author: "Choula S.S.",
    date: "2024-12-01",
    readTime: "5 min read",
    order: 0,
  },
  {
    title: "Tips for Finding the Perfect Gig",
    excerpt: "Learn how to maximize your earnings and find work that matches your skills and schedule.",
    content: `Finding the right gig can transform your work-life balance and boost your income. Here are our top tips for success on the Frenvi platform:

1. Complete Your Profile: Workers with complete profiles receive 3x more job offers. Add your skills, experience, and availability.

2. Be Responsive: Respond to job offers quickly. Businesses value prompt communication.

3. Build Your Reputation: Deliver quality work and maintain high ratings to unlock premium opportunities.

4. Stay Flexible: Be open to different types of work. Variety can lead to new skills and better earnings.

5. Track Your Earnings: Use our dashboard to monitor your income and identify peak earning times.`,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
    category: "Tips",
    author: "Frenvi Team",
    date: "2024-11-25",
    readTime: "3 min read",
    order: 1,
  },
  {
    title: "Business Owners: Why Use Frenvi?",
    excerpt: "See how Frenvi helps businesses find reliable, skilled workers on demand with instant payouts.",
    content: `Running a business is challenging enough without worrying about staffing. Frenvi solves this by providing instant access to qualified, vetted workers when you need them most.

Our platform offers:

- Flexible Staffing: Scale your workforce up or down based on demand
- Quality Assurance: Every worker is background-checked and skill-verified
- Cost Efficiency: Pay only for the hours you need, no long-term commitments
- Instant Payouts: Workers get paid immediately, ensuring motivation and retention

Businesses using Frenvi report 40% faster hiring times and 25% reduction in staffing costs. Whether you need temporary help for a busy season or specialized skills for a project, we've got you covered.

Join hundreds of businesses already benefiting from our platform's efficiency and reliability.`,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
    category: "Business",
    author: "Frenvi Team",
    date: "2024-11-20",
    readTime: "4 min read",
    order: 2,
  },
  {
    title: "Our Mission: Removing Barriers to Opportunity",
    excerpt: "Read about our vision to create a world where talent matters more than connections.",
    content: `The world has never been short of talent. It has been short of giving talent a chance. This belief drives everything we do at Frenvi.

Too often, opportunity is reserved for those with the right connections, background, or introductions. We believe this is fundamentally wrong. Skills and dedication should be the only requirements for success.

Frenvi was founded to challenge this reality. We're building a platform where anyone can showcase their abilities, find work that matches their skills, and earn with dignity.

Our mission extends beyond just connecting workers and businesses. We're creating an ecosystem that values merit, promotes fairness, and opens doors for those who deserve them.

Every day, we're working to remove barriers and create a more equitable future for work.`,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop",
    category: "Company",
    author: "Choula S.S.",
    date: "2024-11-15",
    readTime: "6 min read",
    order: 3,
  },
];

export const tutorialCategorySeed = [
  { type: "tutorial", name: "Doers", slug: "doers", order: 1 },
  { type: "tutorial", name: "Posters", slug: "posters", order: 2 },
  { type: "tutorial", name: "Getting Started", slug: "getting-started", order: 3 },
];

export const featureCategorySeed = [
  { type: "feature", name: "Posters", slug: "posters", order: 1 },
  { type: "feature", name: "Doers", slug: "doers", order: 2 },
  { type: "feature", name: "Community", slug: "community", order: 3 },
];

export const tutorialItemSeed = [
  { title: "How Frenvi Works", desc: "Understand the Doer journey, from discovering local hourly work to completing a Boon.", label: "DOERS - GETTING STARTED", tab: "doers", videoId: "uciiEuPnJI0", order: 0 },
  { title: "How to Accept a Boon", desc: "Learn how to explore available Boons, review the details and accept an opportunity.", label: "DOERS - BOON BASICS", tab: "doers", videoId: "4ON8YSIsUtI", order: 1 },
  { title: "How to Give Your Skill Test", desc: "A walkthrough of the Doer assessment and how to demonstrate your current skills.", label: "DOERS - SKILLS", tab: "doers", videoId: "AdCZdGNoZoQ", order: 2 },
  { title: "How to Post a Boon", desc: "Learn how to create an hourly task or shift, add the requirement details and publish it for Doers.", label: "POSTERS - POST A BOON", tab: "posters", videoId: "ChMsIG-KDEc", order: 3 },
];

export const featureItemSeed = [
  {"name": "Business Crew", "icon": "🏪", "image": "", "short": "Your people. Your branches. First call.", "description": "Run more than one branch? Register your business on Frenvi. People who worked with you before, and new people, can join your Crew on their own by selecting your business in the app. When you post a Boon, your Crew sees it first. If nobody accepts, it opens to regular Doers.", "info": "Example: Aqua QSR with several branches. For Posters: fill shifts with trusted people first. For Doers: join the businesses you want to work for.", "categories": ["posters", "doers"], "isNew": false, "order": 0},
  {"name": "Captain", "icon": "🚩", "image": "", "short": "Lead your crew. Fill big events.", "description": "Experienced Doers can become a Captain for a designation or category, for example a Banquet Captain for event catering. Post an event requirement once, and share it with your own verified crew first.", "info": "For Captains: build a verified crew and lead it. For Posters: book a ready, trusted team for events and large orders. Unfilled spots open to regular verified Doers.", "categories": ["doers", "posters"], "isNew": false, "order": 1},
  {"name": "Frenvi Fellowship", "icon": "🎓", "image": "", "short": "Earn experience. Build proof.", "description": "A programme for students and newcomers. Complete real Boons, build your reputation and grow through six stages: Explorer, Contributor, Professional, Specialist, Fellow and Ambassador.", "info": "Not a certificate. Proof of the work you actually did. Founding Fellows, Season 1.", "categories": ["doers", "community"], "isNew": false, "order": 2},
  {"name": "Squad Mode", "icon": "👥", "image": "", "short": "Build a team. Work together. Grow together.", "description": "Work doesn’t always have to be a solo journey. Doers can team up and take on opportunities together.", "info": "For Posters: Request a team for your requirements. For Doers: Build your squad and work together.", "categories": ["posters", "doers"], "isNew": false, "order": 3},
  {"name": "Bulk Boon Posting", "icon": "📦", "image": "", "short": "Multiple requirements. One posting.", "description": "Why post one task at a time? Verified businesses can post many people, or several shifts, in a single workflow.", "info": "Designed for restaurants, cafes, bakeries and businesses with recurring workforce requirements.", "categories": ["posters"], "isNew": false, "order": 4},
  {"name": "Weekly & Monthly Planner", "icon": "📅", "image": "", "short": "Plan ahead. Stay prepared.", "description": "A smarter way to plan work. Posters can organise upcoming workforce requirements, while Doers can plan their availability.", "info": "For Posters: Plan upcoming staffing requirements. For Doers: Organise your working schedule.", "categories": ["posters", "doers"], "isNew": false, "order": 5},
  {"name": "Boon Drops", "icon": "⚡", "image": "", "short": "Unexpected opportunities. Be ready.", "description": "Discover time-sensitive opportunities in your locality. When businesses need support, Doers can discover available boons.", "info": "For Posters: Reach nearby talent for urgent requirements. For Doers: Discover and respond to local opportunities.", "categories": ["posters", "doers"], "isNew": false, "order": 6},
  {"name": "Reputation & Skill Profile", "icon": "🏆", "image": "", "short": "Your work speaks for you.", "description": "Build a recognisable identity through completed work, verified skills and genuine performance.", "info": "For Doers: Build your professional reputation. For Posters: Discover people based on skills and work history.", "categories": ["doers", "posters"], "isNew": false, "order": 7},
  {"name": "Flexible Work Planner", "icon": "⏱️", "image": "", "short": "Your time. Your choices.", "description": "Get more control over how you organise your working hours and discover opportunities that fit your schedule.", "info": "Designed to make flexible hourly work easier to organise.", "categories": ["doers"], "isNew": false, "order": 8},
  {"name": "Local Leaderboard", "icon": "🥇", "image": "", "short": "Your locality. Your recognition.", "description": "A community recognition system celebrating outstanding Doers and Posters based on genuine platform activity.", "info": "Recognise top performers, trusted businesses and active community members.", "categories": ["community", "doers", "posters"], "isNew": false, "order": 9},
  {"name": "Frenvi Challenges", "icon": "🎯", "image": "", "short": "Challenge yourself. Make your mark.", "description": "Community-driven challenges that encourage participation, skill development and meaningful activity.", "info": "For Doers and Posters: Participate in challenges and earn recognition through real achievements.", "categories": ["community", "doers", "posters"], "isNew": false, "order": 10},
  {"name": "Founder’s Circle", "icon": "🔥", "image": "", "short": "Be part of the first wave.", "description": "An early-member identity for people and businesses helping shape the Frenvi community from the beginning.", "info": "Founding-member recognition and early-member benefits.", "categories": ["community", "doers", "posters"], "isNew": false, "order": 11},
];

export const teamCategorySeed = [
  { type: "team", name: "Leadership", slug: "leadership", order: 0 },
  { type: "team", name: "Engineering", slug: "engineering", order: 1 },
  { type: "team", name: "Design", slug: "design", order: 2 },
];

export const teamMemberSeed = [
  { name: "Alex Morgan", category: "leadership", role: "Founder", order: 0 },
  { name: "Priya Sharma", category: "leadership", role: "Co-founder", order: 1 },
  { name: "Rahul Verma", category: "engineering", role: "Lead Engineer", order: 0 },
  { name: "Sneha Iyer", category: "engineering", role: "Frontend Developer", order: 1 },
  { name: "Karan Patel", category: "engineering", role: "Backend Developer", order: 2 },
  { name: "Ananya Rao", category: "design", role: "Product Designer", order: 0 },
  { name: "Vikram Singh", category: "design", role: "UI Designer", order: 1 },
];
