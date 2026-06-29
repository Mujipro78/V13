module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'lib/**/*.js',
    'recode/**/*.js',
    '!lib/asupan.js',
    '!lib/bokep.js',
    '!lib/sticker/**'
  ],
  coverageDirectory: 'coverage'
};
