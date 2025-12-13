const pluginNavigation = require("@11ty/eleventy-navigation");

module.exports = function (eleventyConfig) {
  // Use the Eleventy Navigation plugin (for later navigation)
  eleventyConfig.addPlugin(pluginNavigation);

  // Copy CSS to the output folder as-is
  eleventyConfig.addPassthroughCopy("css");

  return {
    dir: {
      input: "src",        // where our templates live
      includes: "../_includes", // use _includes at project root
      output: "_site"      // output folder
    },
    templateFormats: ["njk", "html"]
  };
};
