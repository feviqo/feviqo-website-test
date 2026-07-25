import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import { Resend } from "resend";
import nodemailer from "nodemailer";

import pg from "pg";

// Helper function to send email notification to FEVIQO team on new booking
async function sendEmailNotification(booking: any) {
  // Configured notification target, defaulting to partner@feviqo.com and rexanmedia01@gmail.com
  const envEmail = process.env.NOTIFICATION_EMAIL;
  const primaryEmails = ["partner@feviqo.com", "rexanmedia01@gmail.com"];
  if (envEmail) {
    const list = envEmail.split(",").map(e => e.trim()).filter(Boolean);
    for (const e of list) {
      if (!primaryEmails.includes(e)) {
        primaryEmails.push(e);
      }
    }
  }

  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465");
  const smtpUser = process.env.SMTP_USER || "rexanmedia01@gmail.com";
  const smtpPass = process.env.SMTP_PASS || "hnwrrcsxdypvvtkf";

  console.log(`[Notification Trigger] New booking submitted: ${booking.id} by ${booking.name} (${booking.company})`);

  const emailHtml = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #FAFAFC;">
      <h2 style="color: #6C5CE7; margin-bottom: 5px;">New Booking Request</h2>
      <p style="color: #666; font-size: 14px; margin-top: 0;">A prospective client just completed the consultation booking form.</p>
      
      <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
      
      <table style="width: 100%; font-size: 14px; line-height: 1.6;">
        <tr>
          <td style="width: 30%; color: #888; font-weight: bold; padding: 6px 0;">Request ID</td>
          <td style="font-family: monospace; font-weight: bold; color: #111;">${booking.id}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Client Name</td>
          <td style="color: #111;">${booking.name}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Email</td>
          <td style="color: #111;"><a href="mailto:${booking.email}" style="color: #6C5CE7; text-decoration: none;">${booking.email}</a></td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Phone Number</td>
          <td style="color: #111; font-weight: bold;">${booking.phone || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Company</td>
          <td style="color: #111; font-weight: bold;">${booking.company}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Website</td>
          <td style="color: #111;">${booking.website ? `<a href="${booking.website.startsWith('http') ? booking.website : `https://${booking.website}`}" target="_blank" style="color: #6C5CE7; text-decoration: none;">${booking.website}</a>` : 'Not provided'}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Country (Invoice)</td>
          <td style="color: #111; font-weight: bold;">${booking.country || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">State/Prov (Invoice)</td>
          <td style="color: #111; font-weight: bold;">${booking.state || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Selected Plan</td>
          <td style="color: #111;"><span style="background-color: #EFEFFA; color: #6C5CE7; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">${booking.plan || 'Growth Tier'}</span></td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Est. Monthly Budget</td>
          <td style="color: #2ED573; font-weight: bold;">${booking.budget || 'Unspecified'}</td>
        </tr>
        <tr>
          <td style="color: #888; font-weight: bold; padding: 6px 0;">Referral Channel</td>
          <td style="color: #111;">${booking.channel || 'Unspecified'}</td>
        </tr>
      </table>
      
      <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
      
      <div style="background-color: #FFF; border: 1px solid #EAEAEA; padding: 15px; border-radius: 8px;">
        <span style="font-size: 11px; font-weight: bold; color: #888; text-transform: uppercase;">Client Brief Message:</span>
        <p style="margin: 8px 0 0 0; font-size: 13px; color: #333; line-height: 1.5; font-style: italic;">
          "${booking.message || 'No custom brief supplied.'}"
        </p>
      </div>
      
      <div style="margin-top: 25px; text-align: center;">
        <a href="${process.env.APP_URL || 'https://feviqo.com'}" style="background-color: #6C5CE7; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">
          Open Secure Lead Center
        </a>
      </div>
      
      <p style="text-align: center; font-size: 11px; color: #AAA; margin-top: 30px;">
        This is an automated system notification from your FEVIQO web applet.
      </p>
    </div>
  `;

  // 1. Send via Nodemailer SMTP (Primary)
  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      },
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 10000,
      tls: {
        rejectUnauthorized: false
      }
    });

    const info = await transporter.sendMail({
      from: `"FEVIQO Agency" <${smtpUser}>`,
      to: primaryEmails.join(", "),
      subject: `🚨 [NEW LEAD] FEVIQO Consultation Request from ${booking.company}`,
      html: emailHtml
    });

    console.log(`[Notification Success] Lead alert successfully delivered via Nodemailer SMTP to ${primaryEmails.join(", ")} (Message ID: ${info.messageId})`);
    return;
  } catch (smtpErr: any) {
    console.warn(`[Notification Warning] Nodemailer SMTP send failed: ${smtpErr?.message || smtpErr}. Trying Resend fallback...`);
  }

  // 2. Fallback to Resend API if API Key is set
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      let fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
      if (fromEmail.includes("@gmail.com") || fromEmail.includes("@yahoo.com") || fromEmail.includes("@hotmail.com")) {
        fromEmail = "onboarding@resend.dev";
      }

      for (const targetEmail of primaryEmails) {
        const result = await resend.emails.send({
          from: `Rexan Media <${fromEmail}>`,
          replyTo: "rexanmedia01@gmail.com",
          to: targetEmail,
          subject: `🚨 [NEW LEAD] FEVIQO Consultation Request from ${booking.company}`,
          html: emailHtml
        });

        if (result.error) {
          console.warn(`[Notification Warning] Failed to send lead alert to ${targetEmail} via Resend: ${result.error.message}`);
        } else {
          console.log(`[Notification Success] Lead alert delivered to ${targetEmail} via Resend (ID: ${result.data?.id})`);
        }
      }
    } catch (error) {
      console.error("[Notification Error] Failed to send email alert via Resend:", error);
    }
  }
}


// Database initialization for Render persistence
let pgPool;
if (process.env.DATABASE_URL) {
  pgPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  pgPool.query(`
    CREATE TABLE IF NOT EXISTS portfolio_store (
      id VARCHAR(50) PRIMARY KEY,
      data JSONB NOT NULL
    );
    CREATE TABLE IF NOT EXISTS queries_store (
      id VARCHAR(50) PRIMARY KEY,
      data JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `).catch(e => console.error("Failed to initialize PostgreSQL table:", e));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // Password for admin actions - simple & robust
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Rehan@031146";

  // Auth helper middleware
  const adminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (authHeader === ADMIN_PASSWORD) {
      next();
    } else {
      res.status(401).json({ error: "Unauthorized. Invalid admin password." });
    }
  };

  // API Route to submit booking (Public)
  app.post("/api/booking", async (req, res) => {
    try {
      const { name, email, phone, company, website, country, state, budget, channel, message, plan } = req.body;

      if (!name || !email || !phone || !company) {
        return res.status(400).json({ error: "Missing required fields: name, email, phone, company" });
      }

      const queryData = {
        id: `FEV-${Math.floor(Math.random() * 900000 + 100000)}`,
        name,
        email,
        phone,
        company,
        website: website || "",
        country: country || "",
        state: state || "",
        budget: budget || "",
        channel: channel || "",
        message: message || "",
        plan: plan || "",
        status: "New", // Default status: New, Contacted, In Progress, Archived
        notes: "",
        timestamp: new Date().toISOString()
      };

      let savedToPg = false;
      if (pgPool) {
        try {
          await pgPool.query(
            "INSERT INTO queries_store (id, data) VALUES ($1, $2)",
            [queryData.id, JSON.stringify(queryData)]
          );
          savedToPg = true;
        } catch(e) {
          console.error("Failed to save query to PG, falling back to JSON:", e);
        }
      } 
      
      if (!savedToPg) {
        const filePath = path.join(process.cwd(), "queries.json");
        let queries = [];
        if (fs.existsSync(filePath)) {
          try {
            const fileContent = fs.readFileSync(filePath, "utf-8");
            queries = JSON.parse(fileContent);
          } catch (e) {}
        }
        queries.push(queryData);
        fs.writeFileSync(filePath, JSON.stringify(queries, null, 2), "utf-8");
      }

      // Trigger email notification asynchronously to avoid blocking the client request
      // Await the email notification so Cloud Run doesn't freeze the container before it sends
      try {
        await sendEmailNotification(queryData);
      } catch (err) {
        console.error("Failed to execute email notification trigger:", err);
      }

      res.status(200).json({ success: true, booking: queryData });
    } catch (error) {
      console.error("Error in /api/booking:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // API Route to fetch queries (Admin protected)
  app.get("/api/queries", adminAuth, async (req, res) => {
    let pgQueries = [];
    if (pgPool) {
      try {
        const result = await pgPool.query("SELECT data FROM queries_store ORDER BY created_at DESC");
        pgQueries = result.rows.map(row => row.data);
      } catch (e) {
        console.error("Error reading queries from PG, falling back to JSON:", e);
      }
    }
    
    let jsonQueries = [];
    const filePath = path.join(process.cwd(), "queries.json");
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        jsonQueries = JSON.parse(fileContent).reverse();
      } catch (e) {
        console.error("Error reading queries.json", e);
      }
    }
    
    // Merge by ID to avoid duplicates, preferring PG
    const merged = [...pgQueries];
    const pgIds = new Set(pgQueries.map(q => q.id));
    for (const jq of jsonQueries) {
      if (!pgIds.has(jq.id)) {
        merged.push(jq);
      }
    }
    
    merged.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    res.json(merged);
  });

  // API Route to update a query status/notes (Admin protected)
  app.put("/api/queries/:id", adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      
      if (pgPool) {
        const result = await pgPool.query("SELECT data FROM queries_store WHERE id = $1", [id]);
        if (result.rowCount === 0) return res.status(404).json({ error: "Query not found" });
        
        let queryData = result.rows[0].data;
        if (status !== undefined) queryData.status = status;
        if (notes !== undefined) queryData.notes = notes;
        
        await pgPool.query("UPDATE queries_store SET data = $1 WHERE id = $2", [JSON.stringify(queryData), id]);
        return res.json({ success: true, query: queryData });
      }

      const filePath = path.join(process.cwd(), "queries.json");
      if (!fs.existsSync(filePath)) return res.status(404).json({ error: "No queries found" });
      const fileContent = fs.readFileSync(filePath, "utf-8");
      let queries = JSON.parse(fileContent);
      const index = queries.findIndex((q: any) => q.id === id);
      if (index === -1) return res.status(404).json({ error: "Query not found" });
      
      if (status !== undefined) queries[index].status = status;
      if (notes !== undefined) queries[index].notes = notes;
      
      fs.writeFileSync(filePath, JSON.stringify(queries, null, 2), "utf-8");
      res.json({ success: true, query: queries[index] });
    } catch (error) {
      console.error("Error updating query:", error);
      res.status(500).json({ error: "Failed to update query" });
    }
  });

  // API Route to delete/archive a query (Admin protected)
  app.delete("/api/queries/:id", adminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      
      if (pgPool) {
        const result = await pgPool.query("DELETE FROM queries_store WHERE id = $1 RETURNING id", [id]);
        if (result.rowCount === 0) return res.status(404).json({ error: "Query not found" });
        return res.json({ success: true, message: "Query deleted successfully" });
      }

      const filePath = path.join(process.cwd(), "queries.json");
      if (!fs.existsSync(filePath)) return res.status(404).json({ error: "No queries found" });
      const fileContent = fs.readFileSync(filePath, "utf-8");
      let queries = JSON.parse(fileContent);
      const filteredQueries = queries.filter((q: any) => q.id !== id);
      if (queries.length === filteredQueries.length) return res.status(404).json({ error: "Query not found" });
      
      fs.writeFileSync(filePath, JSON.stringify(filteredQueries, null, 2), "utf-8");
      res.json({ success: true, message: "Query deleted successfully" });
    } catch (error) {
      console.error("Error deleting query:", error);
      res.status(500).json({ error: "Failed to delete query" });
    }
  });

  // API Route to verify Admin password
  app.post("/api/admin/verify", (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // Helper functions for portfolio JSON persistence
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
        const res = await pgPool.query(`SELECT data FROM portfolio_store WHERE id = 'main'`);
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
          `INSERT INTO portfolio_store (id, data) VALUES ('main', $1)
           ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data`, 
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
        id: `work-custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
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
            console.log(`[File Delete] Removed unused local video asset from disk: ${localFilePath}`);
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
  app.post("/api/portfolio/upload", adminAuth, express.raw({ type: "video/mp4", limit: "500mb" }), (req, res) => {
    try {
      const videosDir = path.join(process.cwd(), "videos");
      if (!fs.existsSync(videosDir)) {
        fs.mkdirSync(videosDir, { recursive: true });
      }

      const originalName = req.query.filename ? String(req.query.filename) : "video.mp4";
      const cleanName = originalName.replace(/[^a-zA-Z0-9.-]/g, "_");
      const ext = path.extname(cleanName) || ".mp4";
      const baseName = path.basename(cleanName, ext);
      const uniqueFileName = `${baseName}-${Date.now()}${ext}`;
      const destPath = path.join(videosDir, uniqueFileName);

      fs.writeFileSync(destPath, req.body);
      console.log(`[Upload Success] Saved binary MP4 video to disk: ${destPath} (Bytes: ${req.body.length})`);

      res.json({ success: true, url: `/videos/${uniqueFileName}` });
    } catch (e) {
      console.error("Upload error:", e);
      res.status(500).json({ error: "Failed to upload video file" });
    }
  });

  // API Route to test SMTP connection (Admin protected)
  app.post("/api/admin/smtp-test", adminAuth, async (req, res) => {
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465");
    const smtpUser = process.env.SMTP_USER || "rexanmedia01@gmail.com";
    const smtpPass = process.env.SMTP_PASS || "hnwrrcsxdypvvtkf";
    let notificationEmail = process.env.NOTIFICATION_EMAIL || "partner@feviqo.com, rexanmedia01@gmail.com";

    try {
      console.log(`[Diagnostic] Initializing Nodemailer SMTP connection test to ${smtpHost}:${smtpPort}...`);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        },
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 10000,
        tls: {
          rejectUnauthorized: false
        }
      });

      await transporter.verify();

      const info = await transporter.sendMail({
        from: `"FEVIQO Notification System" <${smtpUser}>`,
        to: notificationEmail,
        subject: "✅ FEVIQO Email System - Diagnostic Test Passed!",
        html: `
          <div style="font-family: sans-serif; max-width: 550px; margin: 0 auto; padding: 25px; border: 2px solid #2ED573; border-radius: 14px; background-color: #FAFCF9;">
            <div style="text-align: center; margin-bottom: 20px;">
              <span style="font-size: 48px;">🎉</span>
              <h2 style="color: #2ED573; margin: 10px 0 5px 0;">SMTP System Verified!</h2>
              <p style="color: #666; font-size: 14px; margin-top: 0;">Your email notification system is working perfectly.</p>
            </div>
            
            <hr style="border: none; border-top: 1px solid #EAEAEA; margin: 20px 0;" />
            
            <table style="width: 100%; font-size: 13px; line-height: 1.6; color: #333;">
              <tr>
                <td style="color: #888; font-weight: bold; width: 35%; padding: 4px 0;">SMTP Host</td>
                <td style="font-family: monospace;">${smtpHost}:${smtpPort}</td>
              </tr>
              <tr>
                <td style="color: #888; font-weight: bold; padding: 4px 0;">Sender Address</td>
                <td style="font-family: monospace;">${smtpUser}</td>
              </tr>
              <tr>
                <td style="color: #888; font-weight: bold; padding: 4px 0;">Receiving Address</td>
                <td style="font-family: monospace; font-weight: bold; color: #6C5CE7;">${notificationEmail}</td>
              </tr>
              <tr>
                <td style="color: #888; font-weight: bold; padding: 4px 0;">Verification Time</td>
                <td>${new Date().toLocaleString()}</td>
              </tr>
            </table>
            
            <hr style="border: none; border-top: 1px solid #EAEAEA; margin: 20px 0;" />
            
            <div style="background-color: #EFEFFA; border: 1px solid #6C5CE7; padding: 12px 16px; border-radius: 8px; font-size: 13px; color: #333;">
              <strong>Active Notification Notice:</strong> All client consultation bookings on FEVIQO will immediately trigger a detailed lead briefing email to your inbox!
            </div>
            
            <p style="text-align: center; font-size: 11px; color: #AAA; margin-top: 30px; margin-bottom: 0;">
              Automated system test from FEVIQO agency platform.
            </p>
          </div>
        `
      });

      console.log(`[Diagnostic Success] SMTP test email dispatched. Message ID: ${info.messageId}`);
      res.json({
        success: true,
        message: `SMTP email service is active. A diagnostic confirmation email has been dispatched to ${notificationEmail}!`,
        messageId: info.messageId,
        config: {
          host: smtpHost,
          port: smtpPort,
          user: smtpUser,
          recipient: notificationEmail
        }
      });
    } catch (error: any) {
      console.error("[Diagnostic Error] SMTP test failed:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Could not connect to SMTP server. Please verify credentials.",
        config: {
          host: smtpHost,
          port: smtpPort,
          user: smtpUser,
          recipient: notificationEmail
        }
      });
    }
  });

  // Support serving files uploaded directly to /assets, /public, or /videos in both dev & production
  app.use('/assets', express.static(path.join(process.cwd(), 'assets')));
  app.use('/public', express.static(path.join(process.cwd(), 'public')));
  app.use('/videos', express.static(path.join(process.cwd(), 'videos')));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
