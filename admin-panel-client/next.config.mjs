// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactCompiler: true,
//   devIndicators: false,

//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "res.cloudinary.com",
//       },
//     ],
//   },
// };

// export default nextConfig;


// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   async rewrites() {
//     const backend = process.env.BACKEND_URL || "http://localhost:5000";
//     return [
//       {
//         source: "/api/:path*",
//         destination: `${backend}/api/:path*`,
//       },
//     ];
//   },
// };

// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  devIndicators: false,
};

export default nextConfig;