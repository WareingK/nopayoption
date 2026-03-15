import { useState, useEffect, useRef, useMemo } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// AFFILIATE LINK CONFIG
// ═══════════════════════════════════════════════════════════════════════════════
// INSTRUCTIONS: Once you sign up for each affiliate program, replace the
// "url" field below with YOUR unique affiliate link. Until then, these
// point to the regular homepage (you just won't earn commission yet).
//
// Affiliate programs to sign up for (see LAUNCH_GUIDE.md):
//   - pCloud:       https://www.pcloud.com/affiliate.html        (20-30% commission)
//   - Notion:       https://www.notion.com/affiliates             (50% for 1 year!)
//   - LanguageTool: https://www.shareasale.com/join/LanguageTool  (50% commission)
//   - Bitwarden:    https://bitwarden.com/partners/               (partner program)
//   - Mega:         https://mega.nz/pro/aff                       (affiliate program)
//   - Codeium:      Contact via website                           (partner program)
//   - Pixlr:        Via Impact.com                                (affiliate network)
//   - ProWritingAid: https://prowritingaid.com/en/Home/Affiliates (25% recurring)
//   - Rocket.Chat:  https://rocket.chat/partners                  (partner program)
//   - Trello:       Via Atlassian Partners                        (partner program)
//   - Lunacy:       Via Icons8 affiliate                          (affiliate program)
//   - Cursor:       Check website for referral program
//
// FORMAT: Just swap the url string. Example:
//   BEFORE: url: "https://www.pcloud.com"
//   AFTER:  url: "https://www.pcloud.com/?ref=YOUR_ID_HERE"
// ═══════════════════════════════════════════════════════════════════════════════

const CATEGORIES = [
  { id: "all", name: "All", icon: "⚡" },
  { id: "design", name: "Design", icon: "🎨" },
  { id: "video", name: "Video", icon: "🎬" },
  { id: "music", name: "Music & Audio", icon: "🎵" },
  { id: "productivity", name: "Productivity", icon: "📋" },
  { id: "dev", name: "Dev Tools", icon: "⌨️" },
  { id: "ai", name: "AI Tools", icon: "🤖" },
  { id: "storage", name: "Cloud Storage", icon: "☁️" },
  { id: "communication", name: "Communication", icon: "💬" },
  { id: "writing", name: "Writing", icon: "✍️" },
  { id: "project", name: "Project Mgmt", icon: "📊" },
  { id: "security", name: "Security", icon: "🔒" },
  { id: "photo", name: "Photography", icon: "📷" },
  { id: "threed", name: "3D & Animation", icon: "🎮" },
  { id: "email", name: "Email", icon: "📧" },
];

const TOOLS = [
  // ── DESIGN ──────────────────────────────────────────────────────────
  {
    id: 1,
    paid: "Adobe Photoshop",
    paidPrice: "$22.99/mo",
    paidLogo: "Ps",
    category: "design",
    alternatives: [
      { name: "Photopea", url: "https://www.photopea.com", rating: 4.7, users: "10M+", description: "Browser-based Photoshop clone. Opens PSD files natively. Zero install — just open and edit.", tags: ["Browser", "PSD Support", "Free"], affiliate: false },
      { name: "GIMP", url: "https://www.gimp.org", rating: 4.3, users: "20M+", description: "Full-featured open-source image editor with massive plugin ecosystem. Cross-platform.", tags: ["Desktop", "Open Source", "Plugins"], affiliate: false },
      { name: "Pixlr", url: "https://pixlr.com", rating: 4.1, users: "5M+", description: "Quick online photo editor with AI-powered tools. Great for fast social media edits.", tags: ["Browser", "AI Tools", "Quick"], affiliate: true },
    ],
  },
  {
    id: 2,
    paid: "Figma (Paid)",
    paidPrice: "$15/mo",
    paidLogo: "Fi",
    category: "design",
    alternatives: [
      { name: "Figma (Free)", url: "https://figma.com", rating: 4.8, users: "15M+", description: "3 free projects with full feature access. Industry standard for UI/UX design.", tags: ["Browser", "Collaboration", "3 Projects"], affiliate: false },
      { name: "Penpot", url: "https://penpot.app", rating: 4.3, users: "500K+", description: "Open-source design & prototyping tool. Unlimited projects. SVG-native format.", tags: ["Open Source", "Unlimited", "SVG"], affiliate: false },
      { name: "Lunacy", url: "https://icons8.com/lunacy", rating: 4.2, users: "1M+", description: "Free design software with thousands of built-in icons, illustrations, and photos.", tags: ["Desktop", "Free Assets", "Sketch Support"], affiliate: true },
    ],
  },
  // ── VIDEO ───────────────────────────────────────────────────────────
  {
    id: 3,
    paid: "Adobe Premiere Pro",
    paidPrice: "$22.99/mo",
    paidLogo: "Pr",
    category: "video",
    alternatives: [
      { name: "DaVinci Resolve", url: "https://www.blackmagicdesign.com/products/davinciresolve", rating: 4.8, users: "8M+", description: "Hollywood-grade editor, color grading & VFX. Used in actual film production. Insanely powerful for free.", tags: ["Desktop", "Pro Grade", "Color Grading"], affiliate: false },
      { name: "Kdenlive", url: "https://kdenlive.org", rating: 4.2, users: "3M+", description: "Open-source multi-track video editor with effects, transitions, and proxy editing.", tags: ["Open Source", "Multi-track", "Free"], affiliate: false },
      { name: "CapCut", url: "https://www.capcut.com", rating: 4.5, users: "50M+", description: "Free video editor with trending effects and templates. Perfect for TikTok, Reels, and Shorts.", tags: ["Browser + Desktop", "Social Media", "Effects"], affiliate: false },
    ],
  },
  // ── MUSIC ───────────────────────────────────────────────────────────
  {
    id: 4,
    paid: "Spotify Premium",
    paidPrice: "$11.99/mo",
    paidLogo: "♫",
    category: "music",
    alternatives: [
      { name: "Spotify Free", url: "https://spotify.com", rating: 3.8, users: "400M+", description: "Same 100M+ song library, ad-supported. Desktop app allows on-demand playback.", tags: ["Streaming", "Huge Library", "Ad-Supported"], affiliate: false },
      { name: "YouTube Music", url: "https://music.youtube.com", rating: 4.0, users: "100M+", description: "Free tier with ads. Access virtually every song & live performance via YouTube's catalog.", tags: ["Browser", "Vast Catalog", "Free"], affiliate: false },
      { name: "SoundCloud", url: "https://soundcloud.com", rating: 4.1, users: "75M+", description: "Discover indie & emerging artists. Free streaming with a vibrant creator community.", tags: ["Indie", "Community", "Free"], affiliate: false },
    ],
  },
  // ── PRODUCTIVITY ────────────────────────────────────────────────────
  {
    id: 5,
    paid: "Microsoft 365",
    paidPrice: "$6.99/mo",
    paidLogo: "Ms",
    category: "productivity",
    alternatives: [
      { name: "LibreOffice", url: "https://www.libreoffice.org", rating: 4.4, users: "200M+", description: "Complete office suite: Writer, Calc, Impress. Opens & saves all MS Office formats.", tags: ["Desktop", "Open Source", "Full Suite"], affiliate: false },
      { name: "Google Docs", url: "https://docs.google.com", rating: 4.6, users: "1B+", description: "Real-time collaboration in the cloud. Works on any device with a browser.", tags: ["Browser", "Collaboration", "Free"], affiliate: false },
      { name: "Notion", url: "https://www.notion.so", rating: 4.5, users: "30M+", description: "All-in-one workspace for notes, docs, wikis, and project management. Generous free tier.", tags: ["Browser", "All-in-One", "Free Tier"], affiliate: true },
    ],
  },
  // ── DEV TOOLS ───────────────────────────────────────────────────────
  {
    id: 6,
    paid: "GitHub Copilot",
    paidPrice: "$10/mo",
    paidLogo: "</>",
    category: "dev",
    alternatives: [
      { name: "Codeium", url: "https://codeium.com", rating: 4.5, users: "1M+", description: "Free AI code completion. Supports 70+ languages with extensions for all major IDEs.", tags: ["AI", "Free", "Multi-IDE"], affiliate: true },
      { name: "Tabby", url: "https://tabby.tabbyml.com", rating: 4.2, users: "500K+", description: "Self-hosted AI coding assistant. Full privacy — your code never leaves your machine.", tags: ["Self-Hosted", "Private", "Open Source"], affiliate: false },
      { name: "Cursor (Free)", url: "https://cursor.sh", rating: 4.6, users: "2M+", description: "AI-first code editor with a generous free tier. Built on VS Code, feels instantly familiar.", tags: ["Editor", "AI", "Free Tier"], affiliate: true },
    ],
  },
  // ── AI TOOLS ────────────────────────────────────────────────────────
  {
    id: 7,
    paid: "ChatGPT Plus",
    paidPrice: "$20/mo",
    paidLogo: "AI",
    category: "ai",
    alternatives: [
      { name: "Claude (Free)", url: "https://claude.ai", rating: 4.7, users: "50M+", description: "Anthropic's AI assistant. Excellent at writing, analysis, coding, and long-document understanding.", tags: ["AI Chat", "Writing", "Free Tier"], affiliate: false },
      { name: "Google Gemini", url: "https://gemini.google.com", rating: 4.3, users: "100M+", description: "Google's AI with real-time search integration. Free access to highly capable models.", tags: ["AI Chat", "Search", "Free"], affiliate: false },
      { name: "HuggingChat", url: "https://huggingface.co/chat", rating: 4.0, users: "5M+", description: "Open-source AI chat with multiple model choices. No account required to start.", tags: ["Open Source", "Multi-Model", "Free"], affiliate: false },
    ],
  },
  // ── CLOUD STORAGE ───────────────────────────────────────────────────
  {
    id: 8,
    paid: "Dropbox Plus",
    paidPrice: "$11.99/mo",
    paidLogo: "Db",
    category: "storage",
    alternatives: [
      { name: "Google Drive", url: "https://drive.google.com", rating: 4.5, users: "1B+", description: "15 GB free. Deep integration with Google Workspace apps and seamless mobile sync.", tags: ["15GB Free", "Integration", "Sync"], affiliate: false },
      { name: "Mega", url: "https://mega.nz", rating: 4.3, users: "300M+", description: "20 GB free with end-to-end encryption by default. Strong privacy focus.", tags: ["20GB Free", "Encrypted", "Private"], affiliate: true },
      { name: "pCloud", url: "https://partner.pcloud.com/r/154444", rating: 4.2, users: "20M+", description: "10 GB free. Lifetime plans available (one-time payment, never pay again). Swiss privacy.", tags: ["10GB Free", "Lifetime Plans", "Swiss Privacy"], affiliate: true },
    ],
  },
  // ── COMMUNICATION ───────────────────────────────────────────────────
  {
    id: 9,
    paid: "Slack Pro",
    paidPrice: "$8.75/mo",
    paidLogo: "#",
    category: "communication",
    alternatives: [
      { name: "Discord", url: "https://discord.com", rating: 4.6, users: "200M+", description: "Voice, video, text. Unlimited message history. Great for teams, communities, and gaming.", tags: ["Free", "Voice/Video", "Unlimited"], affiliate: false },
      { name: "Element", url: "https://element.io", rating: 4.1, users: "10M+", description: "Open-source Matrix-based chat. Self-hostable. End-to-end encrypted by default.", tags: ["Open Source", "Encrypted", "Self-Host"], affiliate: false },
      { name: "Rocket.Chat", url: "https://www.rocket.chat", rating: 4.0, users: "12M+", description: "Open-source team chat platform. Self-hosted or cloud. Highly customizable.", tags: ["Open Source", "Self-Host", "Custom"], affiliate: true },
    ],
  },
  // ── WRITING ─────────────────────────────────────────────────────────
  {
    id: 10,
    paid: "Grammarly Premium",
    paidPrice: "$12/mo",
    paidLogo: "Gr",
    category: "writing",
    alternatives: [
      { name: "LanguageTool", url: "https://languagetool.org", rating: 4.4, users: "10M+", description: "Grammar, style & spell checker supporting 30+ languages. Open-source core. Browser extension.", tags: ["Multi-Language", "Open Source", "Browser"], affiliate: true },
      { name: "Hemingway Editor", url: "https://hemingwayapp.com", rating: 4.3, users: "5M+", description: "Makes your writing bold and clear. Highlights complex sentences and passive voice.", tags: ["Clarity", "Free Online", "Simple"], affiliate: false },
      { name: "ProWritingAid Free", url: "https://prowritingaid.com", rating: 4.2, users: "3M+", description: "In-depth writing analysis with style suggestions. Free for 500 words per check.", tags: ["Style Check", "Free Tier", "Detailed"], affiliate: true },
    ],
  },
  // ── PROJECT MGMT ────────────────────────────────────────────────────
  {
    id: 11,
    paid: "Jira",
    paidPrice: "$8.15/user/mo",
    paidLogo: "Ji",
    category: "project",
    alternatives: [
      { name: "Plane", url: "https://plane.so", rating: 4.4, users: "500K+", description: "Open-source project management that looks modern. The Jira alternative done right.", tags: ["Open Source", "Modern UI", "Free"], affiliate: false },
      { name: "Taiga", url: "https://taiga.io", rating: 4.1, users: "1M+", description: "Open-source Agile project management with beautiful Kanban and Scrum boards.", tags: ["Agile", "Open Source", "Kanban"], affiliate: false },
      { name: "Trello (Free)", url: "https://trello.com", rating: 4.3, users: "50M+", description: "Simple Kanban boards with a generous free tier. Perfect for individuals and small teams.", tags: ["Kanban", "Simple", "Free Tier"], affiliate: true },
    ],
  },
  // ── SECURITY ────────────────────────────────────────────────────────
  {
    id: 12,
    paid: "1Password",
    paidPrice: "$2.99/mo",
    paidLogo: "1P",
    category: "security",
    alternatives: [
      { name: "Bitwarden", url: "https://bitwarden.com", rating: 4.7, users: "10M+", description: "Open-source password manager. Free for individuals. Independently security-audited.", tags: ["Open Source", "Free", "Audited"], affiliate: true },
      { name: "KeePassXC", url: "https://keepassxc.org", rating: 4.4, users: "5M+", description: "Offline password manager — your data stays 100% local. Cross-platform and open-source.", tags: ["Offline", "Local Only", "Open Source"], affiliate: false },
      { name: "Proton Pass", url: "https://proton.me/pass", rating: 4.3, users: "3M+", description: "From Proton (ProtonMail). End-to-end encrypted. Free tier with unlimited passwords.", tags: ["Encrypted", "Unlimited", "Free"], affiliate: true },
    ],
  },
  // ── PHOTOGRAPHY ─────────────────────────────────────────────────────
  {
    id: 13,
    paid: "Adobe Lightroom",
    paidPrice: "$9.99/mo",
    paidLogo: "Lr",
    category: "photo",
    alternatives: [
      { name: "darktable", url: "https://www.darktable.org", rating: 4.3, users: "3M+", description: "Open-source photography workflow and RAW developer. Non-destructive editing.", tags: ["Open Source", "RAW", "Non-Destructive"], affiliate: false },
      { name: "RawTherapee", url: "https://rawtherapee.com", rating: 4.2, users: "2M+", description: "Powerful open-source RAW photo processor with advanced color handling.", tags: ["Open Source", "RAW", "Advanced"], affiliate: false },
      { name: "Photopea", url: "https://www.photopea.com", rating: 4.7, users: "10M+", description: "Also handles RAW files, Camera RAW presets, and basic photo workflow — all in browser.", tags: ["Browser", "RAW Support", "Free"], affiliate: false },
    ],
  },
  // ── 3D & ANIMATION ──────────────────────────────────────────────────
  {
    id: 14,
    paid: "Autodesk Maya",
    paidPrice: "$235/mo",
    paidLogo: "Ma",
    category: "threed",
    alternatives: [
      { name: "Blender", url: "https://www.blender.org", rating: 4.8, users: "15M+", description: "Industry-grade 3D creation suite. Modeling, animation, VFX, rendering. Completely free forever.", tags: ["Open Source", "Full Suite", "Industry Grade"], affiliate: false },
      { name: "Spline", url: "https://spline.design", rating: 4.3, users: "2M+", description: "Easy 3D design tool in the browser. Great for web/app 3D elements and interactions.", tags: ["Browser", "Web 3D", "Easy"], affiliate: false },
      { name: "Daz Studio", url: "https://www.daz3d.com/daz-studio", rating: 4.0, users: "1M+", description: "Free 3D character and scene creation. Huge marketplace for 3D assets.", tags: ["Characters", "Free", "Assets"], affiliate: false },
    ],
  },
  // ── EMAIL ───────────────────────────────────────────────────────────
  {
    id: 15,
    paid: "Mailchimp (Standard)",
    paidPrice: "$20/mo",
    paidLogo: "Mc",
    category: "email",
    alternatives: [
      { name: "Brevo (Sendinblue)", url: "https://www.brevo.com", rating: 4.3, users: "5M+", description: "300 emails/day free. Email marketing, SMS, and CRM in one platform.", tags: ["300/day Free", "CRM", "SMS"], affiliate: true },
      { name: "MailerLite", url: "https://www.mailerlite.com", rating: 4.5, users: "2M+", description: "Free for up to 1,000 subscribers. Drag-and-drop editor, automations, and landing pages.", tags: ["1K Subs Free", "Automation", "Easy"], affiliate: true },
      { name: "Buttondown", url: "https://buttondown.com", rating: 4.4, users: "500K+", description: "Minimalist newsletter tool. Free for first 100 subscribers. Markdown-first.", tags: ["Newsletters", "Minimal", "Free Tier"], affiliate: false },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "2px" }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < full ? "#F59E0B" : i === full && partial > 0 ? "#F59E0B" : "#374151", opacity: i < full ? 1 : i === full && partial > 0 ? partial : 0.3, fontSize: "13px" }}>★</span>
      ))}
      <span style={{ color: "var(--text-muted)", fontSize: "12px", marginLeft: "4px", fontFamily: "var(--font-mono)" }}>{rating}</span>
    </span>
  );
};

const Tag = ({ children, highlight }) => (
  <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "0.02em", background: highlight ? "rgba(16, 185, 129, 0.12)" : "rgba(255,255,255,0.04)", color: highlight ? "#10B981" : "var(--text-muted)", border: highlight ? "1px solid rgba(16, 185, 129, 0.2)" : "1px solid rgba(255,255,255,0.06)" }}>
    {children}
  </span>
);

const AffiliateTag = () => (
  <span style={{ display: "inline-block", padding: "2px 6px", borderRadius: "3px", fontSize: "9px", fontFamily: "var(--font-mono)", letterSpacing: "0.05em", textTransform: "uppercase", background: "rgba(99, 102, 241, 0.1)", color: "#818CF8", border: "1px solid rgba(99, 102, 241, 0.15)", marginLeft: "6px" }}>
    partner
  </span>
);

// ── AD PLACEMENT ──────────────────────────────────────────────────────────────
// Replace the placeholder content with your actual AdSense ad units.
// See LAUNCH_GUIDE.md for instructions on setting up Google AdSense.

const AdBanner = () => (
  <div style={{ margin: "32px 0", padding: "16px 24px", borderRadius: "12px", background: "linear-gradient(135deg, rgba(99, 102, 241, 0.06), rgba(168, 85, 247, 0.06))", border: "1px solid rgba(99, 102, 241, 0.1)", textAlign: "center" }}>
    <span style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "var(--text-muted)", opacity: 0.5, letterSpacing: "0.1em", textTransform: "uppercase" }}>advertisement</span>
    {/* ── REPLACE THIS BLOCK WITH YOUR ADSENSE CODE ── */}
    <div style={{ padding: "24px 0", color: "var(--text-muted)", fontSize: "13px" }}>
      <div style={{ fontSize: "13px", opacity: 0.6, fontFamily: "var(--font-mono)" }}>— Your Ad Here —</div>
      <div style={{ fontSize: "11px", opacity: 0.4, marginTop: "4px" }}>Replace with Google AdSense 728×90</div>
    </div>
    {/* ── END ADSENSE BLOCK ── */}
  </div>
);

// ── TOOL CARD ─────────────────────────────────────────────────────────────────

const ToolCard = ({ tool, index, forceExpand }) => {
  const [expanded, setExpanded] = useState(false);
  const isExpanded = forceExpand || expanded;
  const savings = tool.paidPrice.match(/[\d.]+/)?.[0];

  return (
    <div className="card-enter" style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)", animationDelay: `${index * 60}ms` }}>
      <div onClick={() => setExpanded(!expanded)} style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: isExpanded ? "1px solid var(--border)" : "1px solid transparent", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "linear-gradient(135deg, #EF4444, #DC2626)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "14px", color: "white", flexShrink: 0 }}>{tool.paidLogo}</div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "16px" }}>{tool.paid}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#EF4444", background: "rgba(239, 68, 68, 0.1)", padding: "2px 8px", borderRadius: "4px", textDecoration: "line-through" }}>{tool.paidPrice}</span>
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "2px" }}>
              {tool.alternatives.length} free alternatives → <span style={{ color: "#10B981", fontWeight: 600 }}>Save ${(parseFloat(savings) * 12).toFixed(0)}/yr</span>
            </div>
          </div>
        </div>
        <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.3s", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", color: "var(--text-muted)", fontSize: "14px", flexShrink: 0 }}>▾</div>
      </div>

      <div style={{ maxHeight: isExpanded ? "800px" : "0px", overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)" }}>
        <div style={{ padding: "8px" }}>
          {tool.alternatives.map((alt, i) => (
            <a key={i} href={alt.url} target="_blank" rel="noopener noreferrer" className="alt-link" style={{ borderBottom: i < tool.alternatives.length - 1 ? "1px solid rgba(255,255,255,0.03)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px", flexWrap: "wrap", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg, #10B981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "13px", color: "white", flexShrink: 0 }}>{alt.name[0]}</div>
                  <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "14px" }}>{alt.name}</span>
                  {alt.affiliate && <AffiliateTag />}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{alt.users}</span>
                  <StarRating rating={alt.rating} />
                </div>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: "1.5", margin: "6px 0 10px 40px" }}>{alt.description}</p>
              <div style={{ display: "flex", gap: "6px", marginLeft: "40px", flexWrap: "wrap" }}>
                {alt.tags.map((tag, j) => <Tag key={j} highlight={tag === "Free" || tag === "Open Source" || tag === "Free Tier"}>{tag}</Tag>)}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── NEWSLETTER ────────────────────────────────────────────────────────────────
// This is a mock signup form. To make it functional, connect it to:
//   - Buttondown (free for 100 subs): https://buttondown.com
//   - MailerLite (free for 1000 subs): https://www.mailerlite.com
//   - Brevo/Sendinblue (free 300/day): https://www.brevo.com
// See LAUNCH_GUIDE.md for setup instructions.

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <div id="newsletter" style={{ margin: "48px 0", padding: "32px", borderRadius: "16px", background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(59, 130, 246, 0.08))", border: "1px solid rgba(16, 185, 129, 0.15)", textAlign: "center" }}>
      <h3 style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, margin: "0 0 6px" }}>Never pay for software again</h3>
      <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: "0 0 20px" }}>Weekly free alternatives + deals. Join subscribers saving thousands per year.</p>
      {!submitted ? (
        <div style={{ display: "flex", gap: "8px", maxWidth: "420px", margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
          <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ flex: "1 1 240px", padding: "12px 16px", borderRadius: "10px", border: "1px solid var(--border)", background: "rgba(0,0,0,0.2)", color: "var(--text-primary)", fontSize: "14px", fontFamily: "var(--font-body)", outline: "none" }} />
          <button onClick={() => email && setSubmitted(true)} style={{ padding: "12px 24px", borderRadius: "10px", border: "none", background: "#10B981", color: "white", fontWeight: 600, fontSize: "14px", cursor: "pointer", fontFamily: "var(--font-body)", whiteSpace: "nowrap" }}>Subscribe Free</button>
        </div>
      ) : (
        <div style={{ color: "#10B981", fontWeight: 600, fontSize: "15px" }}>✓ You're in! Check your inbox.</div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandAll, setExpandAll] = useState(false);
  const searchRef = useRef(null);

  const filteredTools = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch = !search || tool.paid.toLowerCase().includes(q) || tool.alternatives.some((alt) => alt.name.toLowerCase().includes(q) || alt.description.toLowerCase().includes(q) || alt.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const totalSavings = TOOLS.reduce((sum, tool) => {
    const price = parseFloat(tool.paidPrice.match(/[\d.]+/)?.[0] || 0);
    return sum + price * 12;
  }, 0);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "/" && document.activeElement !== searchRef.current) { e.preventDefault(); searchRef.current?.focus(); }
      if (e.key === "Escape") searchRef.current?.blur();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ── STICKY HEADER ── */}
      <header style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100, background: "rgba(10, 10, 12, 0.85)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg, #10B981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "16px", color: "white" }}>$</div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "20px", letterSpacing: "-0.02em" }}>SubFree</span>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <a href="#newsletter" style={{ padding: "8px 16px", borderRadius: "8px", background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.2)", color: "#10B981", fontSize: "13px", fontWeight: 600 }}>Subscribe</a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ padding: "64px 24px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-100px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse, rgba(16, 185, 129, 0.06), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#10B981", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "12px" }}>stop paying for software</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "16px" }}>
            Free alternatives<br />
            <span style={{ background: "linear-gradient(135deg, #10B981, #3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>to everything.</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "17px", maxWidth: "540px", margin: "0 auto 32px", lineHeight: 1.6 }}>
            Discover the best free tools that replace expensive subscriptions. No signups. No paywalls. Just answers.
          </p>

          {/* Search */}
          <div className="search-wrap" style={{ maxWidth: "560px", margin: "0 auto 32px", display: "flex", alignItems: "center", gap: "10px", padding: "12px 20px", borderRadius: "14px", border: "1px solid var(--border)", background: "var(--surface)", transition: "all 0.2s" }}>
            <span style={{ fontSize: "18px", opacity: 0.5 }}>🔍</span>
            <input ref={searchRef} type="text" placeholder='Search "Photoshop", "Slack", "Figma"...' value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, border: "none", background: "transparent", color: "var(--text-primary)", fontSize: "15px", fontFamily: "var(--font-body)", outline: "none" }} />
            <kbd style={{ padding: "2px 8px", borderRadius: "5px", background: "rgba(255,255,255,0.06)", color: "var(--text-muted)", fontSize: "11px", fontFamily: "var(--font-mono)", border: "1px solid rgba(255,255,255,0.08)" }}>/</kbd>
          </div>

          {/* Stats */}
          <div className="hero-stats" style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
            {[
              { value: `${TOOLS.reduce((s, t) => s + t.alternatives.length, 0)}+`, label: "Free Tools" },
              { value: `$${totalSavings.toFixed(0)}`, label: "Yearly Savings" },
              { value: `${CATEGORIES.length - 1}`, label: "Categories" },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 800, color: "#10B981" }}>{stat.value}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={{ padding: "0 24px 24px", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px", WebkitOverflowScrolling: "touch" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat.id} className={`cat-btn ${activeCategory === cat.id ? "active" : ""}`} onClick={() => setActiveCategory(cat.id)}>
              <span>{cat.icon}</span><span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <main style={{ padding: "0 24px 80px", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>
            {filteredTools.length} {filteredTools.length === 1 ? "result" : "results"}
          </span>
          <button onClick={() => setExpandAll(!expandAll)} style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", fontSize: "12px", fontFamily: "var(--font-mono)", cursor: "pointer" }}>
            {expandAll ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px" }}>
          {filteredTools.map((tool, i) => (
            <div key={tool.id}>
              <ToolCard tool={tool} index={i} forceExpand={expandAll} />
              {(i + 1) % 5 === 0 && i < filteredTools.length - 1 && <AdBanner />}
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "8px" }}>No results found</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Try a different search term or category</p>
          </div>
        )}

        <Newsletter />

        {/* Transparency footer */}
        <div style={{ marginTop: "48px", padding: "24px", borderRadius: "12px", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)" }}>
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "15px", marginBottom: "8px" }}>How SubFree stays free</h4>
          <p style={{ color: "var(--text-muted)", fontSize: "13px", lineHeight: 1.6 }}>
            Some links are affiliate/partner links — when you sign up for a paid tier through them, we may earn a small commission at no extra cost to you. We also display tasteful ads. This lets us keep SubFree 100% free and constantly updated. Partnerships never influence our ratings or recommendations.
          </p>
        </div>

        {/* Site Footer */}
        <footer style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--border)", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "18px", marginBottom: "12px" }}>SubFree</div>
          <p style={{ color: "var(--text-muted)", fontSize: "12px", lineHeight: 1.6, maxWidth: "500px", margin: "0 auto 20px" }}>
            The internet's best directory of free alternatives to paid software and subscription services. Updated weekly.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginBottom: "20px", flexWrap: "wrap" }}>
            {["About", "Submit a Tool", "Advertise", "Blog", "Contact"].map((link) => (
              <a key={link} href="#" style={{ color: "var(--text-muted)", fontSize: "13px" }}>{link}</a>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text-muted)", opacity: 0.5 }}>© 2026 SubFree. All rights reserved.</div>
        </footer>
      </main>
    </div>
  );
}
