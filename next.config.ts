import type { NextConfig } from "next";

// Túnel HTTPS do bot. O endereço muda se o túnel reiniciar no servidor: atualize aqui.
const BOT_URL = 'https://guru-educated-simpsons-examinations.trycloudflare.com';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/painel',
        destination: BOT_URL,
      },
      {
        source: '/painel/:path*',
        destination: `${BOT_URL}/:path*`,
      },
      {
        source: '/style.css',
        destination: `${BOT_URL}/style.css`,
      },
      {
        source: '/app.js',
        destination: `${BOT_URL}/app.js`,
      },
      {
        source: '/api/deals',
        destination: `${BOT_URL}/api/deals`,
      },
      {
        source: '/api/deals/:path*',
        destination: `${BOT_URL}/api/deals/:path*`,
      },
      {
        source: '/api/status',
        destination: `${BOT_URL}/api/status`,
      },
      {
        source: '/api/whatsapp/:path*',
        destination: `${BOT_URL}/api/whatsapp/:path*`,
      },
      {
        source: '/api/groups/:path*',
        destination: `${BOT_URL}/api/groups/:path*`,
      },
      {
        source: '/api/metrics/:path*',
        destination: `${BOT_URL}/api/metrics/:path*`,
      },
      {
        source: '/api/instagram/:path*',
        destination: `${BOT_URL}/api/instagram/:path*`,
      },
      {
        source: '/api/admin/:path*',
        destination: `${BOT_URL}/api/admin/:path*`,
      },
      {
        source: '/api/commands/:path*',
        destination: `${BOT_URL}/api/commands/:path*`,
      },
      {
        source: '/api/manual/:path*',
        destination: `${BOT_URL}/api/manual/:path*`,
      },
      {
        source: '/api/backups/:path*',
        destination: `${BOT_URL}/api/backups/:path*`,
      },
      {
        source: '/api/prices/:path*',
        destination: `${BOT_URL}/api/prices/:path*`,
      },
      {
        source: '/api/price-history/:path*',
        destination: `${BOT_URL}/api/price-history/:path*`,
      },
      {
        source: '/api/settings',
        destination: `${BOT_URL}/api/settings`,
      },
      {
        source: '/api/auth/:path*',
        destination: `${BOT_URL}/api/auth/:path*`,
      },
      {
        source: '/api/connections/:path*',
        destination: `${BOT_URL}/api/connections/:path*`,
      },
      {
        source: '/api/analytics/:path*',
        destination: `${BOT_URL}/api/analytics/:path*`,
      },
      {
        source: '/api/audit/:path*',
        destination: `${BOT_URL}/api/audit/:path*`,
      },
      {
        source: '/api/niches',
        destination: `${BOT_URL}/api/niches`,
      },
      {
        source: '/api/logs',
        destination: `${BOT_URL}/api/logs`,
      },
      {
        source: '/api/history/:path*',
        destination: `${BOT_URL}/api/history/:path*`,
      },
      {
        source: '/api/coupons/:path*',
        destination: `${BOT_URL}/api/coupons/:path*`,
      },
      {
        source: '/api/alerts/:path*',
        destination: `${BOT_URL}/api/alerts/:path*`,
      },
      {
        source: '/api/shortener/:path*',
        destination: `${BOT_URL}/api/shortener/:path*`,
      },
      {
        source: '/api/trigger-cycle',
        destination: `${BOT_URL}/api/trigger-cycle`,
      },
      {
        source: '/temp_media/:path*',
        destination: `${BOT_URL}/temp_media/:path*`,
      }
    ];
  },
};

export default nextConfig;
