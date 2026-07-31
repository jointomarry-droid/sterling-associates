import { db } from "./db";
import { hashPassword } from "./auth";

const DEFAULT_SETTINGS: Record<string, string> = {
  site_name: "Sterling & Associates",
  tagline: "Advocates & Solicitors",
  site_email: "contact@sterling-law.example",
  site_phone: "+1 (212) 555-0184",
  site_address: "800 Fifth Avenue, Suite 2400, New York, NY 10065",
  hours: "Mon – Fri: 9:00 AM – 6:00 PM",
  hero_title: "Trusted Counsel for Life's Most Important Matters",
  hero_subtitle:
    "For over three decades, Sterling & Associates has delivered decisive, strategic legal representation to individuals and businesses across the nation.",
  about_short:
    "Founded in 1989, Sterling & Associates is a full-service law firm built on a foundation of integrity, precision, and an unwavering commitment to our clients' interests.",
  stats_clients: "2500+",
  stats_cases: "4800+",
  stats_years: "35+",
  stats_wins: "92%",
  linkedin_url: "",
  twitter_url: "",
  facebook_url: "",
  instagram_url: "",
  admin_notice:
    "Default credentials: username admin, password admin123. Change them from Settings after first login.",
};

export function seedSettings() {
  const insert = db.prepare(
    "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)"
  );
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    insert.run(key, value);
  }
}

export function seedAdmin() {
  const exists = db
    .prepare("SELECT COUNT(*) AS count FROM users")
    .get() as { count: number };
  if (exists.count > 0) return;
  const passwordHash = hashPassword("admin123");
  db.prepare(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)"
  ).run("admin", passwordHash);
}

export function seedPracticeAreas() {
  const count = (db.prepare("SELECT COUNT(*) AS count FROM practice_areas").get() as { count: number }).count;
  if (count > 0) return;
  const insert = db.prepare(
    `INSERT INTO practice_areas (name, slug, summary, content, icon, featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const areas = [
    {
      name: "Corporate Law",
      slug: "corporate-law",
      icon: "building2",
      summary:
        "Structured transactions, governance, and strategic counsel that keep your business moving forward.",
      content:
        "From entity formation to complex mergers and acquisitions, our corporate team advises startups, private companies, and public institutions on every stage of the business lifecycle.\n\nOur attorneys negotiate and draft shareholder agreements, employment contracts, and commercial leases, and provide ongoing governance counsel to boards and executives. We are trusted advisors during high-stakes transactions where precision matters.",
      featured: 1,
    },
    {
      name: "Criminal Defense",
      slug: "criminal-defense",
      icon: "gavel",
      summary:
        "Aggressive, thorough representation protecting your rights, reputation, and freedom.",
      content:
        "Facing criminal charges is one of the most serious moments in a person's life. Our criminal defense attorneys investigate every detail, challenge unlawful searches and procedures, and build the strongest possible defense at every stage of the process.\n\nFrom arraignment through trial and appeal, we stand beside our clients with discretion and determination, working to secure dismissals, reduced charges, and favorable resolutions.",
      featured: 1,
    },
    {
      name: "Family Law",
      slug: "family-law",
      icon: "heart",
      summary:
        "Compassionate guidance through divorce, custody, and adoption with your family's future in mind.",
      content:
        "Family law requires both legal skill and human understanding. We help clients navigate divorce, child custody, spousal support, and adoption with sensitivity and strategic clarity.\n\nWherever possible we pursue mediation and collaborative resolution; when litigation becomes necessary, we advocate forcefully to protect what matters most — your children and your future.",
      featured: 1,
    },
    {
      name: "Real Estate Law",
      slug: "real-estate-law",
      icon: "home",
      summary:
        "Complete counsel for residential, commercial, and development transactions from contract to closing.",
      content:
        "Real estate transactions involve substantial assets and complex regulations. Our real estate attorneys handle purchases, sales, leases, financing, and land development for individuals, investors, and commercial developers.\n\nWe conduct rigorous title review, negotiate purchase and sale agreements, and resolve boundary and zoning disputes — protecting your investment at every turn.",
      featured: 0,
    },
    {
      name: "Employment Law",
      slug: "employment-law",
      icon: "briefcase",
      summary:
        "Protecting employees and employers alike on discrimination, harassment, and wage claims.",
      content:
        "Workplace disputes can jeopardize livelihoods and companies. We represent employees in discrimination, harassment, retaliation, and wage-and-hour claims, and counsel employers on compliance and risk management.\n\nFrom severance negotiation to workplace investigations, we deliver practical, decisive counsel that resolves conflicts and prevents recurrence.",
      featured: 0,
    },
    {
      name: "Personal Injury",
      slug: "personal-injury",
      icon: "shield",
      summary:
        "Full recovery of compensation for accident victims and their families, no win no fee.",
      content:
        "When you are injured through someone else's negligence, you deserve an advocate who will fight for every dollar you are owed. We represent victims of car accidents, medical malpractice, premises liability, and wrongful death.\n\nWe investigate the facts, consult experts, and negotiate aggressively with insurers — and we are prepared to take your case to trial when necessary.",
      featured: 0,
    },
    {
      name: "Intellectual Property",
      slug: "intellectual-property",
      icon: "lightbulb",
      summary:
        "Protecting the ideas, brands, and inventions that give your business its competitive edge.",
      content:
        "Innovation is valuable only if it is protected. Our IP attorneys secure trademarks, patents, and copyrights, and enforce those rights against infringement in court and before the relevant offices.\n\nWe help technology companies, creators, and startups build and defend the intangible assets that define their success.",
      featured: 0,
    },
    {
      name: "Estate Planning",
      slug: "estate-planning",
      icon: "landmark",
      summary:
        "Wills, trusts, and probate administration designed to preserve your legacy for generations.",
      content:
        "Estate planning is about peace of mind. We draft wills, revocable and irrevocable trusts, powers of attorney, and healthcare directives tailored to your family and goals.\n\nOur attorneys also guide executors and beneficiaries through probate administration, minimizing tax exposure and conflict at the moment it matters most.",
      featured: 0,
    },
  ];
  for (const [i, a] of areas.entries()) {
    insert.run(a.name, a.slug, a.summary, a.content, a.icon, a.featured, i + 1);
  }
}

export function seedLawyers() {
  const count = (db.prepare("SELECT COUNT(*) AS count FROM lawyers").get() as { count: number }).count;
  if (count > 0) return;
  const insert = db.prepare(
    `INSERT INTO lawyers (name, slug, title, bio, email, phone, bar_number, education, experience_years, languages, practice_area_ids, featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const getAreaId = (slug: string) =>
    (db.prepare("SELECT id FROM practice_areas WHERE slug = ?").get(slug) as { id: number }).id;

  const lawyers = [
    {
      name: "Sarah Mitchell",
      slug: "sarah-mitchell",
      title: "Managing Partner",
      bio: "Sarah leads the firm's corporate practice, advising boards and executives on mergers, acquisitions, and complex commercial transactions. Recognized for two consecutive years among the nation's leading corporate lawyers, she brings thirty years of deal-making experience to every engagement.",
      email: "s.mitchell@sterling-law.example",
      phone: "+1 (212) 555-0110",
      bar_number: "NY 2847101",
      education: "J.D., Harvard Law School · B.A., Princeton University",
      experience_years: 28,
      languages: "English, French",
      practiceAreaSlugs: ["corporate-law", "employment-law"],
      featured: 1,
    },
    {
      name: "David Chen",
      slug: "david-chen",
      title: "Senior Associate, Intellectual Property",
      bio: "David protects the ideas that power innovation. A registered patent attorney, he drafts and litigates patents, trademarks, and trade secrets for technology companies ranging from early-stage startups to Fortune 500 enterprises.",
      email: "d.chen@sterling-law.example",
      phone: "+1 (212) 555-0112",
      bar_number: "NY 3021589",
      education: "J.D., Stanford Law School · B.S., MIT (Electrical Engineering)",
      experience_years: 12,
      languages: "English, Mandarin",
      practiceAreaSlugs: ["intellectual-property", "corporate-law"],
      featured: 1,
    },
    {
      name: "Elena Rodriguez",
      slug: "elena-rodriguez",
      title: "Partner, Family Law",
      bio: "Elena combines courtroom strength with a genuine commitment to families. She has guided more than a thousand clients through divorce, custody, and adoption, and is a certified mediator who resolves most matters without litigation.",
      email: "e.rodriguez@sterling-law.example",
      phone: "+1 (212) 555-0114",
      bar_number: "NY 2514098",
      education: "J.D., Columbia Law School · B.A., University of Texas at Austin",
      experience_years: 21,
      languages: "English, Spanish",
      practiceAreaSlugs: ["family-law"],
      featured: 1,
    },
    {
      name: "Marcus Bennett",
      slug: "marcus-bennett",
      title: "Partner, Criminal Defense",
      bio: "A former federal prosecutor, Marcus has defended clients in state and federal courts for more than two decades. He is known for rigorous cross-examination and an unmatched record of suppressed evidence and dismissed charges.",
      email: "m.bennett@sterling-law.example",
      phone: "+1 (212) 555-0116",
      bar_number: "NY 2619887",
      education: "J.D., Georgetown University Law Center · B.A., Morehouse College",
      experience_years: 24,
      languages: "English",
      practiceAreaSlugs: ["criminal-defense"],
      featured: 0,
    },
    {
      name: "Priya Sharma",
      slug: "priya-sharma",
      title: "Associate, Real Estate Law",
      bio: "Priya represents developers, investors, and families in residential and commercial transactions across the tri-state area. She is lauded for her meticulous due diligence and smooth, on-time closings.",
      email: "p.sharma@sterling-law.example",
      phone: "+1 (212) 555-0118",
      bar_number: "NY 3177894",
      education: "J.D., NYU School of Law · B.A., University of Michigan",
      experience_years: 8,
      languages: "English, Hindi",
      practiceAreaSlugs: ["real-estate-law"],
      featured: 0,
    },
    {
      name: "James O'Connor",
      slug: "james-oconnor",
      title: "Partner, Employment & Labor Law",
      bio: "James defends executives and employers on workplace matters while championing employees who have been wronged. His practice spans discrimination litigation, wage claims, and executive severance negotiation.",
      email: "j.oconnor@sterling-law.example",
      phone: "+1 (212) 555-0120",
      bar_number: "NY 2715621",
      education: "J.D., Cornell Law School · B.A., Boston College",
      experience_years: 26,
      languages: "English",
      practiceAreaSlugs: ["employment-law", "corporate-law"],
      featured: 0,
    },
  ];
  for (const [i, l] of lawyers.entries()) {
    const areaIds = l.practiceAreaSlugs.map((s) => getAreaId(s)).join(",");
    insert.run(
      l.name,
      l.slug,
      l.title,
      l.bio,
      l.email,
      l.phone,
      l.bar_number,
      l.education,
      l.experience_years,
      l.languages,
      areaIds,
      l.featured,
      i + 1
    );
  }
}

export function seedPosts() {
  const count = (db.prepare("SELECT COUNT(*) AS count FROM posts").get() as { count: number }).count;
  if (count > 0) return;
  const insert = db.prepare(
    `INSERT INTO posts (title, slug, excerpt, content, author, category, tags, status, published_at, seo_title, seo_description)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'published', datetime('now', '-4 days'), ?, ?)`
  );
  const posts = [
    {
      title: "Five Questions to Ask Before Signing a Commercial Lease",
      slug: "five-questions-commercial-lease",
      excerpt:
        "A commercial lease is one of the largest long-term commitments a business makes. Here are the terms every founder should scrutinize before signing.",
      content:
        "Your commercial lease will govern your business's finances for years. Before signing, understand what you are actually agreeing to.\n\n**1. What is the real rent?**\nLook beyond the base rent. Identify escalation clauses, percentage rents, and how operating expenses and CAM charges are allocated.\n\n**2. Who is responsible for maintenance?**\nDistinguish between structural repairs and day-to-day maintenance. Landlords typically bear structural costs; tenants often cover interior upkeep. Make the line explicit.\n\n**3. Can you assign or sublet?**\nBusinesses grow, shrink, and relocate. Negotiate a reasonable right to assign the lease or sublet space with landlord consent that cannot be unreasonably withheld.\n\n**4. What happens on default?**\nUnderstand the cure periods, remedies, and whether the landlord can accelerate rent. Personal guarantees are common — know exactly what you are personally exposing.\n\n**5. Are there options to renew?**\nLock in renewal options with defined rent formulas so you are not at the landlord's mercy when the term ends.\n\nThese provisions are negotiable. An experienced real estate attorney can save you tens of thousands of dollars over the life of your lease.",
      author: "Priya Sharma",
      category: "Real Estate Law",
      tags: "commercial lease,business,negotiation",
      seoTitle: "Five Questions to Ask Before Signing a Commercial Lease",
      seoDescription:
        "A practical checklist of the commercial lease terms every business owner should scrutinize before signing.",
    },
    {
      title: "What to Do If You Are Arrested: A Step-by-Step Guide",
      slug: "what-to-do-if-arrested",
      excerpt:
        "Knowing your rights — and exercising them — from the moment of arrest can make a decisive difference in the outcome of your case.",
      content:
        "An arrest is overwhelming, but how you respond in the first hours can shape everything that follows.\n\n**1. Stay calm and silent.**\nExercise your right to remain silent. Anything you say can and will be used against you. Do not discuss the facts with police or with other people in custody.\n\n**2. Ask for a lawyer immediately.**\nRequest an attorney before answering questions. This is your right under the law, and it is not an admission of anything.\n\n**3. Know what you sign.**\nDo not sign any statement or waiver without your attorney present.\n\n**4. Remember the details.**\nNote the officers, the time, and anything unusual. This information helps your lawyer assess the lawfulness of the arrest.\n\n**5. Call us from the moment you are able.**\nThe earlier your defense team is involved, the more options we have — from challenging evidence to negotiating pre-charge resolutions.\n\nProtecting your rights begins immediately. Do not wait until you are in a courtroom.",
      author: "Marcus Bennett",
      category: "Criminal Defense",
      tags: "arrest,rights,criminal defense",
      seoTitle: "What to Do If You Are Arrested",
      seoDescription:
        "A step-by-step guide to protecting your rights from the moment of arrest through the early stages of a criminal case.",
    },
    {
      title: "Custody Arrangements That Actually Work for Children",
      slug: "custody-arrangements-that-work",
      excerpt:
        "The best custody arrangement is not the one that wins in court — it is the one that gives children stability, structure, and a real relationship with both parents.",
      content:
        "Courts evaluate custody using one standard: the best interests of the child. Parents who plan ahead can shape a sensible arrangement rather than leaving it to a judge.\n\n**Prioritize stability.**\nChildren thrive on predictable schedules. A consistent rotation for school days, weekends, and holidays reduces anxiety and conflict.\n\n**Be specific.**\nVague agreements lead to disputes. Define pick-up and drop-off times, holiday schedules, travel arrangements, and communication expectations.\n\n**Put it in writing.**\nEven amicable verbal agreements fail. A written parenting plan, reviewed by an attorney and approved by the court, protects everyone.\n\n**Consider the child's voice.**\nAs children grow, their needs change. Build in a process for reviewing the arrangement as they mature.\n\nDivorce changes a family, but it does not have to break the parent-child bond. Thoughtful planning makes the difference.",
      author: "Elena Rodriguez",
      category: "Family Law",
      tags: "custody,parenting plan,divorce",
      seoTitle: "Custody Arrangements That Actually Work for Children",
      seoDescription:
        "Guidance on creating custody and parenting plans that serve children's best interests and stand up over time.",
    },
    {
      title: "Understanding Non-Compete Agreements Before You Sign",
      slug: "understanding-non-compete-agreements",
      excerpt:
        "Non-compete clauses can quietly limit your next career move. Here is what to look for and how to negotiate fair terms.",
      content:
        "Non-compete and non-solicitation clauses are increasingly common — and increasingly contested. Before you sign, understand what you are giving up.\n\n**Scope and geography.**\nReview the duration, geographic reach, and the scope of restricted activities. Overbroad restrictions are often unenforceable.\n\n**Consideration.**\nIn many jurisdictions, a non-compete is enforceable only if you receive something in exchange — a job offer may not be enough.\n\n**Garden leave and buyouts.**\nSome employers pair restrictions with paid garden leave. This can be a sign of a fair, enforceable clause.\n\n**Negotiate.**\nThese clauses are negotiable, especially for senior roles. Narrow the scope, shorten the term, and ask for carve-outs for your specific expertise.\n\nAn employment attorney can review the clause and tell you — before you sign — whether it will lock you out of your next opportunity.",
      author: "James O'Connor",
      category: "Employment Law",
      tags: "non-compete,employment contract,negotiation",
      seoTitle: "Understanding Non-Compete Agreements Before You Sign",
      seoDescription:
        "A guide to the terms, enforceability, and negotiation of non-compete clauses in employment contracts.",
    },
    {
      title: "Should You Form an LLC or a Corporation?",
      slug: "llc-or-corporation",
      excerpt:
        "Choosing the right business entity is one of the first — and most consequential — decisions founders make. Compare the trade-offs.",
      content:
        "The LLC-versus-corporation decision shapes your taxes, your ability to raise capital, and your personal liability. There is no universal answer, only the right structure for your goals.\n\n**LLC advantages.**\nLLCs offer flexible management, pass-through taxation, and fewer formalities. They are ideal for service businesses, real estate holdings, and most owner-operated companies.\n\n**Corporation advantages.**\nCorporations support multiple classes of stock, which matters for venture capital and equity compensation. A C-corporation is the standard structure for startups planning to raise institutional investment.\n\n**Liability protection.**\nBoth structures shield personal assets from business liabilities — if you observe the formalities that keep the entity separate.\n\n**Making the call.**\nAsk three questions: Do you plan to raise venture capital? Will you issue equity to employees? How complex is your ownership? Your answers will point to the right entity.\n\nThe choice is reversible, but only at a cost. Speak with counsel before you file.",
      author: "Sarah Mitchell",
      category: "Corporate Law",
      tags: "LLC,corporation,business formation",
      seoTitle: "Should You Form an LLC or a Corporation?",
      seoDescription:
        "A founder's guide to choosing between an LLC and a corporation, covering taxes, funding, and liability protection.",
    },
    {
      title: "Estate Planning Basics: It Is About More Than a Will",
      slug: "estate-planning-basics",
      excerpt:
        "A complete estate plan includes powers of attorney, healthcare directives, and trusts — not just a will. Here is why each piece matters.",
      content:
        "Most people assume a will is the whole of estate planning. A comprehensive plan has more moving parts — and skipping them can be costly.\n\n**A will directs your assets.**\nWithout one, the state decides who inherits. A will names your beneficiaries and an executor to carry out your wishes.\n\n**A trust avoids probate.**\nA revocable living trust keeps your assets out of probate, saving time, expense, and privacy for your family.\n\n**Power of attorney covers incapacity.**\nIf you become unable to manage your affairs, a durable power of attorney lets someone you trust act for you — without a court-appointed guardian.\n\n**Healthcare directives honor your wishes.**\nA living will and healthcare proxy ensure your medical preferences are respected and the right person speaks for you.\n\n**Beneficiary designations matter.**\nRetirement accounts and life insurance pass by beneficiary designation, independent of your will. Keep them current.\n\nAn estate plan is a gift to the people you love. The cost of inaction is measured in family conflict and lost assets.",
      author: "Sarah Mitchell",
      category: "Estate Planning",
      tags: "estate planning,will,trust",
      seoTitle: "Estate Planning Basics: It Is About More Than a Will",
      seoDescription:
        "Why a complete estate plan includes wills, trusts, powers of attorney, and healthcare directives.",
    },
  ];
  for (const p of posts) {
    insert.run(
      p.title,
      p.slug,
      p.excerpt,
      p.content,
      p.author,
      p.category,
      p.tags,
      p.seoTitle,
      p.seoDescription
    );
  }
}

export function seedTestimonials() {
  const count = (db.prepare("SELECT COUNT(*) AS count FROM testimonials").get() as { count: number }).count;
  if (count > 0) return;
  const insert = db.prepare(
    "INSERT INTO testimonials (name, role, quote, rating) VALUES (?, ?, ?, ?)"
  );
  const rows = [
    {
      name: "Margaret Holloway",
      role: "Business Owner",
      quote:
        "Sarah Mitchell guided our family business through a complex acquisition with total professionalism. She was responsive, sharp, and genuinely invested in our outcome.",
      rating: 5,
    },
    {
      name: "Robert Klein",
      role: "Former Client",
      quote:
        "Marcus Bennett gave me my life back. His defense was relentless and every step was explained to me clearly. I cannot recommend this firm highly enough.",
      rating: 5,
    },
    {
      name: "Amara Osei",
      role: "Tech Founder",
      quote:
        "David Chen protected our patents through three rounds of funding. He thinks like a technologist and a lawyer at the same time — a rare combination.",
      rating: 5,
    },
  ];
  for (const r of rows) insert.run(r.name, r.role, r.quote, r.rating);
}

export function seedDatabase() {
  seedSettings();
  seedAdmin();
  seedPracticeAreas();
  seedLawyers();
  seedPosts();
  seedTestimonials();
}
