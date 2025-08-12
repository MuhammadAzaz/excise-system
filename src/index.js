// server.js
const express = require('express');
require('dotenv').config();
const cors = require('cors');

const db = require('./models');  
// Import Sequelize instance directly
const sequelize = require('./util/database');

const app = express();
// Enable CORS for frontend
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json()); // for parsing application/json

// 3. Mount your routes  
//    e.g. person routes, user routes, etc.
const personRoutes = require('./routes/personRoutes');
app.use('/api/persons', personRoutes);

// … mount other resource routers the same way …

// 4. Health-check endpoint  
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// 5. Sync models and start server  
//    sync() will create any missing tables. In production you might use migrations instead.
sequelize.sync({ alter: false /* set to true in dev to auto-adjust tables */ })
  .then(() => {
    console.log('✅ Database synced');
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Failed to sync database:', err);
    process.exit(1);
  });