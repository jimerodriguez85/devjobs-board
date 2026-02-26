const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  const pass = await bcrypt.hash("password123", 10);

  await prisma.user.upsert({
    where: { email: "demo@devjobs.com" },
    update: {},
    create: { name: "Demo User", email: "demo@devjobs.com", password: pass },
  });

  const jobs = [
    { title: "Frontend Developer", company: "Vercel", location: "Remote", type: "fulltime", level: "mid", salary: "$80k - $120k", description: "Build modern web interfaces using React and Next.js. Work with the team that creates tools used by millions of developers worldwide.", requirements: "3+ years React experience. Knowledge of Next.js, TypeScript, and CSS-in-JS. Experience with design systems." },
    { title: "Backend Engineer", company: "Stripe", location: "San Francisco, CA", type: "fulltime", level: "senior", salary: "$150k - $200k", description: "Design and build reliable payment infrastructure that processes billions of dollars. Work on distributed systems at massive scale.", requirements: "5+ years backend experience. Proficiency in Ruby, Java, or Go. Experience with distributed systems and databases." },
    { title: "Full-Stack Developer", company: "Shopify", location: "Remote", type: "fulltime", level: "mid", salary: "$90k - $140k", description: "Build e-commerce features that empower millions of merchants. Work across the entire stack from React frontends to Ruby backends.", requirements: "3+ years full-stack experience. React and Ruby on Rails. Experience with GraphQL is a plus." },
    { title: "DevOps Engineer", company: "GitLab", location: "Remote", type: "fulltime", level: "senior", salary: "$130k - $180k", description: "Build and maintain CI/CD pipelines and infrastructure. Help scale systems that serve millions of developers.", requirements: "5+ years DevOps experience. Kubernetes, Terraform, AWS/GCP. Strong Linux administration skills." },
    { title: "Junior React Developer", company: "Notion", location: "New York, NY", type: "fulltime", level: "junior", salary: "$60k - $85k", description: "Join our frontend team to build collaborative tools. Great opportunity for someone starting their career in a supportive environment.", requirements: "1+ year React experience. Understanding of HTML, CSS, JavaScript. Eagerness to learn and grow." },
    { title: "Node.js Developer", company: "Twilio", location: "Remote", type: "contract", level: "mid", salary: "$70/hr", description: "Build real-time communication APIs used by thousands of companies. Work with WebSockets, REST APIs, and messaging protocols.", requirements: "3+ years Node.js. Experience with Express, Socket.io. Understanding of real-time communication patterns." },
    { title: "Mobile Developer", company: "Spotify", location: "Stockholm, Sweden", type: "fulltime", level: "mid", salary: "$95k - $130k", description: "Build features for the world's most popular music streaming app. Work with React Native and native iOS/Android.", requirements: "3+ years mobile development. React Native experience required. Published apps on App Store or Google Play." },
    { title: "Data Engineer", company: "Airbnb", location: "San Francisco, CA", type: "fulltime", level: "senior", salary: "$160k - $210k", description: "Build data pipelines that power machine learning models and business analytics for millions of listings worldwide.", requirements: "5+ years data engineering. Python, Spark, SQL. Experience with Airflow and cloud data warehouses." },
    { title: "UX Engineer", company: "Figma", location: "Remote", type: "fulltime", level: "mid", salary: "$100k - $150k", description: "Bridge the gap between design and engineering. Build interactive prototypes and design system components.", requirements: "3+ years frontend development. Strong CSS skills. Experience with design tools and component libraries." },
    { title: "Security Engineer", company: "Cloudflare", location: "Austin, TX", type: "fulltime", level: "senior", salary: "$140k - $190k", description: "Protect millions of websites from cyber threats. Work on DDoS protection, WAF, and security analytics.", requirements: "5+ years security experience. Knowledge of web security, networking protocols. Scripting in Python or Go." },
    { title: "Part-Time Frontend Dev", company: "Linear", location: "Remote", type: "parttime", level: "mid", salary: "$50/hr", description: "Help build the fastest project management tool. Work on complex UI interactions and animations.", requirements: "3+ years React/TypeScript. Experience with animations and complex state management." },
    { title: "Technical Writer", company: "Supabase", location: "Remote", type: "contract", level: "junior", salary: "$40/hr", description: "Write technical documentation, tutorials, and guides for an open-source Firebase alternative.", requirements: "Strong writing skills. Basic understanding of JavaScript, SQL, and REST APIs. Developer documentation experience is a plus." },
  ];

  for (const job of jobs) {
    await prisma.job.upsert({
      where: { id: job.title.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: job,
    });
  }

  console.log("Seed: 1 user + 12 jobs created");
}

main().catch(console.error).finally(() => prisma.$disconnect());
