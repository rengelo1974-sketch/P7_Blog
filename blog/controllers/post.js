var createError = require('http-errors');
var path = require('path');
var sequelize = require('../models');
var Post = sequelize.models.Post;
var Attachment = sequelize.models.Attachment;

exports.load = async function(req, res, next, postId) {
  try {
    if (!req.load) req.load = {};
    var post = await Post.findByPk(postId, { include: [Attachment] });
    if (!post) {
      return next(createError(404, 'Post ' + postId + ' not found'));
    }
    req.load.post = post;
    next();
  } catch (err) {
    next(err);
  }
};

exports.index = async function(req, res, next) {
  try {
    var posts = await Post.findAll({ include: [Attachment] });
    res.render('posts/index', { posts: posts });
  } catch (err) {
    next(err);
  }
};

exports.show = function(req, res, next) {
  var post = req.load.post;
  res.render('posts/show', { post: post });
};

exports.new = function(req, res, next) {
  var post = { title: '', body: '' };
  res.render('posts/new', { post: post });
};

exports.create = async function(req, res, next) {
  var title = req.body.title;
  var body = req.body.body;

  if (!title || !body) {
    var post = { title: title || '', body: body || '' };
    return res.render('posts/new', { post: post });
  }

  try {
    var post = await Post.create({ title: title, body: body });
    if (req.file) {
      await Attachment.create({
        mime: req.file.mimetype,
        image: req.file.buffer,
        postId: post.id
      });
    }
    res.redirect('/posts/' + post.id);
  } catch (err) {
    next(err);
  }
};

exports.edit = function(req, res, next) {
  var post = req.load.post;
  res.render('posts/edit', { post: post });
};

exports.update = async function(req, res, next) {
  var title = req.body.title;
  var body = req.body.body;
  var post = req.load.post;

  if (!title || !body) {
    post.title = title !== undefined ? title : post.title;
    post.body = body !== undefined ? body : post.body;
    return res.render('posts/edit', { post: post });
  }

  try {
    post.title = title;
    post.body = body;
    await post.save();

    if (req.file) {
      if (post.Attachment) {
        await post.Attachment.destroy();
      }
      await Attachment.create({
        mime: req.file.mimetype,
        image: req.file.buffer,
        postId: post.id
      });
    }
    res.redirect('/posts/' + post.id);
  } catch (err) {
    next(err);
  }
};

exports.destroy = async function(req, res, next) {
  var post = req.load.post;
  try {
    if (post.Attachment) {
      await post.Attachment.destroy();
    }
    await post.destroy();
    res.redirect('/posts');
  } catch (err) {
    next(err);
  }
};

exports.attachment = function(req, res, next) {
  var post = req.load.post;
  if (post.Attachment && post.Attachment.image) {
    res.type(post.Attachment.mime);
    res.send(post.Attachment.image);
  } else {
    res.sendFile(path.join(__dirname, '..', 'public', 'images', 'none.png'));
  }
};
