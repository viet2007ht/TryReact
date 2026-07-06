const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Proxy-aware custom vhost middleware
const vhost = (subdomain, router) => {
  return (req, res, next) => {
    // Check X-Forwarded-Host (from proxies like Netlify/Cloudflare) first, fallback to Host header
    const host = req.headers['x-forwarded-host'] || req.headers.host || '';
    const hostname = host.split(':')[0]; // Remove port number if any
    
    // Check if hostname matches subdomain.localhost or starts with subdomain. for production domains
    const isMatch = hostname === `${subdomain}.localhost` || 
                    hostname.endsWith(`.${subdomain}.localhost`) ||
                    (hostname.startsWith(`${subdomain}.`) && hostname.split('.').length > 2);
    
    if (isMatch) {
      return router(req, res, next);
    }
    next();
  };
};

// --- ADMIN SUBDOMAIN ROUTER ---
const adminRouter = express.Router();

adminRouter.get('/api/stats', (req, res) => {
  res.json({
    subdomain: 'admin',
    stats: {
      usersCount: 1542,
      activeToday: 320,
      systemStatus: 'Healthy'
    }
  });
});

adminRouter.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Nguyễn Việt', email: 'viet@example.com', role: 'Super Admin' },
    { id: 2, name: 'Alex Johnson', email: 'alex@example.com', role: 'Developer' }
  ]);
});

// Admin fallback handler (404)
adminRouter.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found on admin subdomain' });
});


// --- APP/USER SUBDOMAIN ROUTER ---
const appRouter = express.Router();

appRouter.get('/api/profile', (req, res) => {
  res.json({
    subdomain: 'app',
    user: {
      id: 1007,
      name: 'Nguyễn Việt',
      email: 'viet@example.com',
      role: 'Premium Enterprise'
    }
  });
});

// App fallback handler (404)
appRouter.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found on app subdomain' });
});


// --- REGISTER SUBDOMAINS ---
app.use(vhost('admin', adminRouter));
app.use(vhost('app', appRouter));


// --- MAIN ROUTER / DEFAULT HOST ---
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the Node.js backend (Main Landing Page)!' });
});

app.get('/', (req, res) => {
  res.send('<p style="color: purple; font-family: sans-serif; font-weight: bold;">Hello from the Node.js backend!</p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}...`);
  console.log(`- Main API: http://localhost:${PORT}/api/hello`);
  console.log(`- Admin API: http://admin.localhost:${PORT}/api/stats`);
  console.log(`- App API: http://app.localhost:${PORT}/api/profile`);
});

