const resume = '/resume/Avani_D_Poojary_Resume.pdf';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: resume,
        headers: [
          { key: 'Content-Disposition', value: 'attachment; filename="Avani_D_Poojary_Resume.pdf"' },
        ],
      },
    ];
  },
  async redirects() {
    // Addresses of earlier resumes that may still be shared somewhere.
    return [
      { source: '/assets/Avani_Resume.pdf', destination: resume, permanent: true },
      { source: '/assets/Avani_Resume\\(1\\).pdf', destination: resume, permanent: true },
    ];
  },
};

export default nextConfig;
