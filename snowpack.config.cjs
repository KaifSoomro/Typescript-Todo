
module.exports = {
  mount: {
    public: { url: "/", static: true },
    src: { url: "/dist" }
  },
  plugins: [
    [
      "@snowpack/plugin-typescript",
      {}
    ]
  ],
  devOptions: {
    port: 8080,
    hostname: "localhost"
  }
};
