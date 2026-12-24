module.exports = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/deadbean',
  JWT_SECRET: process.env.JWT_SECRET || 'deadbean-dev-secret'
};
