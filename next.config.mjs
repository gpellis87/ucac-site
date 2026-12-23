/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // /events holds placeholder sample data. Keep it off the public site until
      // real events (and a working RSVP) replace it.
      { source: "/events", destination: "/", permanent: false },
      { source: "/events/:slug", destination: "/", permanent: false },
      { source: "/donate", destination: "/support#donate", permanent: false },
      { source: "/membership", destination: "/support#membership", permanent: false },
      { source: "/workshops", destination: "/classes", permanent: true },
      { source: "/workshops/:slug", destination: "/classes/:slug", permanent: true },
      { source: "/exhibits", destination: "/exhibitions", permanent: true },
      { source: "/exhibits/:slug", destination: "/exhibitions/:slug", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
