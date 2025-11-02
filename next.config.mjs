/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
    if (!isServer) {
      // Prevent Webpack from bundling native node modules in the browser build
      config.externals.push('@node-rs/argon2');
    }
    return config;
  },
};

export default nextConfig;
