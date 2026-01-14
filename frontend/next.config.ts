import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback, // 他の設定がある場合は引き継ぐ
      fs: false, // fs モジュールをクライアントサイドから参照されないようにする
    };
    return config;
  },
};

export default nextConfig;
