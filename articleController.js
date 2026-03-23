const Article = require("../models/Article");

// CREATE
exports.createArticle = async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL
exports.getArticles = async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
};

// READ ONE
exports.getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) {
    return res.status(404).json({ message: "Article non trouvé" });
  }

  res.json(article);
};

// UPDATE
exports.updateArticle = async (req, res) => {
  const article = await Article.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(article);
};

// DELETE
exports.deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Article supprimé" });
};

// SEARCH
exports.searchArticles = async (req, res) => {
  const query = req.query.query;

  const articles = await Article.find({
    titre: { $regex: query, $options: "i" }
  });

  res.json(articles);
};