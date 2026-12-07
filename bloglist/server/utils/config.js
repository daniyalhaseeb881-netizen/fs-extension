require('dotenv').config()

const PORT = process.env.PORT || 3001
const MONGODB_URI =
  process.env.NODE_ENV === 'test'
    ? process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/bloglist-test'
    : process.env.MONGODB_URI || 'mongodb://localhost:27017/bloglist'
const SECRET = process.env.SECRET || 'bloglist-secret-key'

module.exports = {
  MONGODB_URI,
  PORT,
  SECRET,
}
