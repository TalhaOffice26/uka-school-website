const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || "mongodb+srv://ukatechnicalbd_db_user:aQF4HdI6IEGvxnRu@cluster0.btta0da.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000
  });

  await client.connect();
  const db = client.db('uka_school');

  cachedClient = client;
  cachedDb = db;
  return { client, db };
}

const handler = async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { db } = await connectToDatabase();
    const collection = db.collection('site_data');

    if (req.method === 'GET') {
      const doc = await collection.findOne({ _id: 'main_site_data' });
      if (!doc || !doc.data) {
        return res.status(200).json({ ok: false, message: 'No custom data found in MongoDB' });
      }

      // Add cache headers for speed: fast revalidation
      res.setHeader('Cache-Control', 'public, s-maxage=1, stale-while-revalidate=5');
      return res.status(200).json({
        ok: true,
        data: doc.data,
        updatedAt: doc.updatedAt
      });
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (!body) {
        body = await new Promise((resolve) => {
          let chunks = '';
          req.on('data', chunk => chunks += chunk);
          req.on('end', () => {
            try { resolve(JSON.parse(chunks)); } catch(e) { resolve(chunks); }
          });
        });
      }

      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch (_) {}
      }

      const incomingData = body && (body.data || body);
      if (!incomingData || typeof incomingData !== 'object') {
        return res.status(400).json({ ok: false, error: 'Invalid payload: data object required' });
      }

      const updatePayload = {
        _id: 'main_site_data',
        data: incomingData,
        updatedAt: new Date(),
        updatedBy: req.headers['x-forwarded-for'] || 'admin_panel'
      };

      await collection.replaceOne({ _id: 'main_site_data' }, updatePayload, { upsert: true });

      return res.status(200).json({
        ok: true,
        message: 'Site data saved permanently to MongoDB Atlas!',
        updatedAt: updatePayload.updatedAt
      });
    }

    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  } catch (error) {
    console.error('API /api/data error:', error);
    return res.status(500).json({ ok: false, error: error.message || 'Internal Server Error' });
  }
};

module.exports = handler;
module.exports.config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb'
    }
  }
};
