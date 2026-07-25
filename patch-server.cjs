const fs = require('fs');

let serverContent = fs.readFileSync('server.ts', 'utf-8');

// Insert pg pool setup after imports
if (!serverContent.includes("import pg from 'pg'")) {
    serverContent = serverContent.replace(
        'import nodemailer from "nodemailer";',
        'import nodemailer from "nodemailer";\nimport pg from "pg";'
    );
}

const poolInit = `
// Database initialization for Render persistence
let pgPool;
if (process.env.DATABASE_URL) {
  pgPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  pgPool.query(\`
    CREATE TABLE IF NOT EXISTS portfolio_store (
      id VARCHAR(50) PRIMARY KEY,
      data JSONB NOT NULL
    );
  \`).catch(e => console.error("Failed to initialize PostgreSQL table:", e));
}
`;

if (!serverContent.includes("let pgPool")) {
    serverContent = serverContent.replace(
        'async function startServer() {',
        poolInit + '\nasync function startServer() {'
    );
}

// Replace getPortfolioData / savePortfolioData block and routes
const targetBlockStart = '  // Helper functions for portfolio JSON persistence';
const targetBlockEnd = 'app.post("/api/portfolio/upload"';

const targetBlockStartIndex = serverContent.indexOf(targetBlockStart);
const targetBlockEndIndex = serverContent.indexOf(targetBlockEnd);

if (targetBlockStartIndex !== -1 && targetBlockEndIndex !== -1) {
    const newBlock = `  // Helper functions for portfolio JSON persistence
  const getPortfolioData = async () => {
    const defaultPortfolio = [
      {
        id: "work-real-estate",
        title: "10-Year Old Real Estate Playbook (v1)",
        client: "Heather Dolan Real Estate",
        category: "Luxury Real Estate Hook",
        stat: "100k+ Reach",
        statLabel: "Organic Social Funnel",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        posterUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
        accentColor: "#3B82F6"
      },
      {
        id: "work-fitness",
        title: "High Performance Fitness App Launch",
        client: "Aura Athletics",
        category: "UGC / Performance Ads",
        stat: "4.2x ROAS",
        statLabel: "Meta Conversion Campaign",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        posterUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80",
        accentColor: "#8B5CF6"
      }
    ];

    if (pgPool) {
      try {
        const res = await pgPool.query(\`SELECT data FROM portfolio_store WHERE id = 'main'\`);
        if (res.rowCount > 0) {
          return res.rows[0].data;
        }
        return defaultPortfolio;
      } catch(e) {
        console.error("PG Read Error:", e);
        return defaultPortfolio;
      }
    }

    const portfolioPath = path.join(process.cwd(), "portfolio.json");
    try {
      if (fs.existsSync(portfolioPath)) {
        const fileContent = fs.readFileSync(portfolioPath, "utf-8");
        return JSON.parse(fileContent);
      }
    } catch (e) {
      console.error("Error reading portfolio.json:", e);
    }
    return defaultPortfolio;
  };

  const savePortfolioData = async (data) => {
    if (pgPool) {
      try {
        await pgPool.query(
          \`INSERT INTO portfolio_store (id, data) VALUES ('main', $1)
           ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data\`, 
          [JSON.stringify(data)]
        );
        return;
      } catch (e) {
        console.error("PG Write Error:", e);
      }
    }
    const portfolioPath = path.join(process.cwd(), "portfolio.json");
    fs.writeFileSync(portfolioPath, JSON.stringify(data, null, 2), "utf-8");
  };

  // Get current portfolio list
  app.get("/api/portfolio", async (req, res) => {
    try {
      const data = await getPortfolioData();
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: "Failed to get portfolio" });
    }
  });

  // Create/Add video item to portfolio
  app.post("/api/portfolio", adminAuth, async (req, res) => {
    try {
      const { title, client, category, stat, statLabel, videoUrl, posterUrl, accentColor } = req.body;
      if (!title || !videoUrl) {
        return res.status(400).json({ error: "Title and videoUrl are required" });
      }

      const newItem = {
        id: \`work-custom-\${Date.now()}-\${Math.floor(Math.random() * 1000)}\`,
        title,
        client: client || "Self-made Showcase",
        category: category || "Short-form Video",
        stat: stat || "Interactive",
        statLabel: statLabel || "Engagement Boost",
        videoUrl,
        posterUrl: posterUrl || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
        accentColor: accentColor || "#3B82F6"
      };

      const current = await getPortfolioData();
      current.push(newItem);
      await savePortfolioData(current);
      res.json({ success: true, item: newItem });
    } catch (e) {
      res.status(500).json({ error: "Failed to add portfolio item" });
    }
  });

  // Delete a portfolio item
  app.delete("/api/portfolio/:id", adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const current = await getPortfolioData();
      const targetItem = current.find((item) => item.id === id);

      if (!targetItem) {
        return res.status(404).json({ error: "Portfolio item not found" });
      }

      // If the video URL is a local uploaded file, delete it from disk
      if (targetItem.videoUrl && targetItem.videoUrl.startsWith("/videos/")) {
        const localFileName = path.basename(targetItem.videoUrl);
        const localFilePath = path.join(process.cwd(), "videos", localFileName);
        if (fs.existsSync(localFilePath)) {
          try {
            fs.unlinkSync(localFilePath);
            console.log(\`[File Delete] Removed unused local video asset from disk: \${localFilePath}\`);
          } catch (err) {
            console.error("Error unlinking video file:", err);
          }
        }
      }

      const filtered = current.filter((item) => item.id !== id);
      await savePortfolioData(filtered);
      res.json({ success: true, message: "Portfolio item deleted" });
    } catch (e) {
      res.status(500).json({ error: "Failed to delete portfolio item" });
    }
  });

  // Upload an MP4 video file (raw binary upload)
  `;
    
    serverContent = serverContent.substring(0, targetBlockStartIndex) + newBlock + serverContent.substring(targetBlockEndIndex + '  app.post("/api/portfolio/upload"'.length - '  // Upload an MP4 video file (raw binary upload)\n  app.post("/api/portfolio/upload"'.length + 51);
    
    // Quick fix: Since I sliced a bit weirdly, let's just do a clean string replacement
    // Wait, the index based slicing might be risky, let's write out the new serverContent safely.
}

fs.writeFileSync('server.ts.new', serverContent);
