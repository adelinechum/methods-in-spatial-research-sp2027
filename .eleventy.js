const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");
const markdownIt = require("markdown-it");
const markdownItAttrs = require("markdown-it-attrs");

module.exports = function(eleventyConfig) {
  // Hosted on GitHub Pages under the instructor's personal account, at
  // <username>.github.io/methods-in-spatial-research-sp2027/, no custom domain.
  // pathPrefix must match the repository name.
  const pathPrefix = '/methods-in-spatial-research-sp2027/';

  // Plugins
  eleventyConfig.addPlugin(syntaxHighlight);
  // Rewrites root-relative links and images (/tutorials/...) to include pathPrefix
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  // Markdown configuration with attributes support (for #img-full, #img-right, etc.)
  const markdownLibrary = markdownIt({
    html: true,
    breaks: false,
    linkify: true
  }).use(markdownItAttrs);
  eleventyConfig.setLibrary("md", markdownLibrary);

  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/tutorials/images");
  eleventyConfig.addPassthroughCopy("src/tutorials/data");
  eleventyConfig.addPassthroughCopy("src/assignments/images");
  eleventyConfig.addPassthroughCopy("src/resources/images");
  eleventyConfig.addPassthroughCopy("src/resources/slides"); // lecture slide PDFs, added after each class

  // Watch targets
  eleventyConfig.addWatchTarget("./src/assets/");

  // Global data
  eleventyConfig.addGlobalData("site", {
    title: "Methods in Spatial Research",
    description: "A4407 Spring 2027 - GSAPP Columbia University"
  });

  eleventyConfig.addGlobalData("environment", {
    baseUrl: pathPrefix
  });

  // Collections for different content types
  eleventyConfig.addCollection("tutorials", function(collectionApi) {
    return collectionApi.getFilteredByGlob("./src/tutorials/*.md")
      .filter(item => item.data.published !== false)
      .sort((a, b) => {
        return (a.data.sequence || 0) - (b.data.sequence || 0);
      });
  });

  eleventyConfig.addCollection("assignments", function(collectionApi) {
    return collectionApi.getFilteredByGlob("./src/assignments/*.md")
      .filter(item => item.data.published !== false)
      .sort((a, b) => {
        return (a.data.sequence || 0) - (b.data.sequence || 0);
      });
  });

  eleventyConfig.addCollection("resources", function(collectionApi) {
    return collectionApi.getFilteredByGlob("./src/resources/*.md")
      .filter(item => item.data.cat !== 'syllabus')
      .filter(item => item.data.published !== false)
      .sort((a, b) => {
        return (a.data.sequence || 0) - (b.data.sequence || 0);
      });
  });

  eleventyConfig.addCollection("projects", function(collectionApi) {
    return collectionApi.getFilteredByGlob("./src/projects/*.md")
      .filter(item => item.data.published !== false)
      .sort((a, b) => {
        return new Date(b.data.date) - new Date(a.data.date);
      });
  });

  eleventyConfig.addCollection("syllabus", function(collectionApi) {
    return collectionApi.getFilteredByGlob("./src/resources/*.md")
      .filter(item => item.data.cat === 'syllabus')
      .filter(item => item.data.published !== false);
  });

  // Filters
  eleventyConfig.addFilter("limit", function(array, limit) {
    return array.slice(0, limit);
  });

  eleventyConfig.addFilter("dateDisplay", function(dateObj) {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  return {
    pathPrefix: pathPrefix,
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
