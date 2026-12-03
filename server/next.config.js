/** @type {import('next').NextConfig} */

const contributorsConfig = require('../contributors.config');

const basePath = contributorsConfig.basePath || '';

const nextConfig = {
  basePath,
  output: 'export',
  reactStrictMode: true,
  images: {
    domains: ['avatars.githubusercontent.com'],
  },
};

module.exports = nextConfig;
