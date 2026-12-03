module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/js");
    eleventyConfig.addPassthroughCopy("src/images");

        eleventyConfig.addFilter("byCategory", function (articles, category) {
        return (articles || []).filter(function (article) {
            return article.data.category === category;
        });
    });
    
    return {
        dir: {
            input: "src",
            includes: "_includes",
            output: "_site"
        },
        templateFormats: ["html", "njk"],
        htmlTemplateEngine: "njk"
    };
};