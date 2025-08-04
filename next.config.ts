import type { NextConfig } from "next";

const nextConfig = {
  experimental: {
    appDir: true,
  },
  webpack: (config: any) => {
    // Handle Three.js examples
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      use: ['raw-loader', 'glslify-loader'],
    });
    return config;
  },
}

export default nextConfig;
