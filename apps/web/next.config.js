/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Enable React strict mode for better development experience
   */
  reactStrictMode: true,

  /**
   * Transpile shared packages from the monorepo
   * This is required for Next.js to process packages from the workspace
   */
  transpilePackages: ['@repo/ui', '@repo/utils'],

  /**
   * SCSS configuration
   */
  sassOptions: {
    includePaths: ['./src/styles'],
  },
};

module.exports = nextConfig;
