module.exports = [
  "strapi::logger",
  "strapi::errors",
  "strapi::security",
  {
    name: "strapi::cors",
    config: {
      enabled: true,
      origin: [
        "https://blog-frontend-nine-henna.vercel.app",
        "https://blog-frontend-fzcervfhy-hugos-projects-33858595.vercel.app",
        "http://localhost:3000",
        "http://localhost:3004",
      ],
      credentials: true,
    },
  },
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
];
