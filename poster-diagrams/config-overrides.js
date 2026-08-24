module.exports = function override(config) {
  config.resolve = config.resolve || {};
  config.resolve.fallback = {
    ...config.resolve.fallback,
    fs: false,
    path: false,
    stream: false,
    buffer: false,
    util: false,
    zlib: false,
    process: false,
  };
  // Strip the "node:" prefix so webpack can resolve them as false (browser shims off)
  config.plugins = config.plugins || [];
  config.resolve.alias = {
    ...config.resolve.alias,
  };
  // Handle node: scheme URIs
  config.module = config.module || {};
  config.module.rules = config.module.rules || [];
  config.externals = {
    ...(config.externals || {}),
  };

  // Tell webpack to ignore node: built-ins used by pptxgenjs
  const NormalModuleReplacementPlugin = require('webpack').NormalModuleReplacementPlugin;
  config.plugins.push(
    new NormalModuleReplacementPlugin(/^node:/, (resource) => {
      resource.request = resource.request.replace(/^node:/, '');
    })
  );

  return config;
};
