const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const fs = require('fs');

let config;
if (process.env.DATABASE_CONFIG_PATH) {
  const raw = JSON.parse(fs.readFileSync(process.env.DATABASE_CONFIG_PATH, 'utf8'));
  // Support both flat config and env-nested config
  config = raw.development || raw;
} else {
  const raw = require('../config/config.json');
  config = raw.development || raw;
}

const sequelize = new Sequelize({
  dialect: config.dialect || 'sqlite',
  storage: config.storage || './blog.sqlite',
  logging: config.logging !== undefined ? config.logging : false
});

sequelize.define('Post', {
  title: { type: DataTypes.STRING },
  body: { type: DataTypes.TEXT }
});

sequelize.define('Attachment', {
  mime: { type: DataTypes.STRING },
  image: { type: DataTypes.BLOB('long') }
});

const Post = sequelize.models.Post;
const Attachment = sequelize.models.Attachment;

Post.hasOne(Attachment, { foreignKey: 'postId' });
Attachment.belongsTo(Post, { foreignKey: 'postId' });

module.exports = sequelize;
