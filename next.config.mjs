// Next.js settings.
// turbopack.root tells Next.js that THIS folder is the project root
// (otherwise it can get confused by other package-lock.json files higher up).
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
