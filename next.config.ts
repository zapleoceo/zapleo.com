import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Static export: rsync to nginx, no Node on the server. Response headers belong to nginx/Cloudflare.
	output: "export",
	images: { unoptimized: true },
	// Predictable paths for nginx try_files: /about/ -> /about/index.html.
	trailingSlash: true,
	// Separate root layouts per language set <html lang> correctly; they need a global 404.
	experimental: { globalNotFound: true },
	reactStrictMode: true,
};

export default nextConfig;
