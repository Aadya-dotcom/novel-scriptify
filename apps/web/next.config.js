/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => {
    return [
      {
        source: "/github",
        destination: "https://github.com/steven-tey/Scriptify",
        permanent: true,
      },
      {
        source: "/sdk",
        destination: "https://www.npmjs.com/package/Scriptify",
        permanent: true,
      },
      {
        source: "/npm",
        destination: "https://www.npmjs.com/package/Scriptify",
        permanent: true,
      },
      {
        source: "/svelte",
        destination: "https://github.com/tglide/Scriptify-svelte",
        permanent: false,
      },
      {
        source: "/vue",
        destination: "https://github.com/naveennaidu/Scriptify-vue",
        permanent: false,
      },
      {
        source: "/vscode",
        destination:
          "https://marketplace.visualstudio.com/items?itemName=bennykok.Scriptify-vscode",
        permanent: false,
      },
      {
        source: "/feedback",
        destination: "https://github.com/steven-tey/Scriptify/issues",
        permanent: true,
      },
      {
        source: "/deploy",
        destination: "https://vercel.com/templates/next.js/Scriptify",
        permanent: true,
      },
    ];
  },
  productionBrowserSourceMaps: true,
};

module.exports = nextConfig;
