const fs = require('fs');
const pg = require('pg');
const path = require('path');

const data = [
  {
    "id": "work-real-estate",
    "title": "10-Year Old Real Estate Playbook (v1)",
    "client": "Heather Dolan Real Estate",
    "category": "Luxury Real Estate Hook",
    "stat": "100k+ Reach",
    "statLabel": "Organic Social Funnel",
    "videoUrl": "https://drive.google.com/uc?export=download&id=1KA6-nRnSq7bA6YZadxuCUZSGpaLBwbGy",
    "posterUrl": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    "accentColor": "#3B82F6"
  },
  {
    "id": "work-adu",
    "title": "Fresno County ADU Unveiling (v4)",
    "client": "Fresno Custom ADUs",
    "category": "ADU CONSTRUCTION LEAD",
    "stat": "5.4x ROAS",
    "statLabel": "Meta Conversion Campaign",
    "videoUrl": "https://drive.google.com/uc?export=download&id=1lw-usVlF88T5UnPhyseCUGn5l1zsXClK",
    "posterUrl": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    "accentColor": "#22C55E"
  }
];

fs.writeFileSync('portfolio.json', JSON.stringify(data, null, 2));

async function run() {
  if (process.env.DATABASE_URL) {
    const pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
    await pool.query(
      "INSERT INTO portfolio_store (id, data) VALUES ('main', $1) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data",
      [JSON.stringify(data)]
    );
    console.log("Updated PG");
    pool.end();
  }
}
run();
