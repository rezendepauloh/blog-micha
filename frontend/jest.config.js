const nextJest = require('next/jest.js');

const createJestConfig = nextJest({
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  coverageDirectory: 'coverage',
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!<rootDir>/src/**/type.ts',
    '!<rootDir>/src/**/styles.{js,ts,jsx,tsx}',
    '!<rootDir>/src/**/*mock*.{js,jsx,ts,tsx}',
    '!<rootDir>/src/styles/**/*.{js,ts,jsx,tsx}',
    '!<rootDir>/src/config/**/*.{js,ts,jsx,tsx}',
    '!<rootDir>/src/pages/**/*.{js,ts,jsx,tsx}',
    '!<rootDir>/**/stories.{js,ts,jsx,tsx}',
    '!<rootDir>/node_modules/',
  ],
  moduleDirectories: ['node_modules', 'src'],
  moduleNameMapper: {
    '^components/(.*)$': '<rootDir>/src/components/$1',
    '^config/(.*)$': '<rootDir>/src/config/$1',
    '^styles/(.*)$': '<rootDir>/src/styles/$1',
    '^utils/(.*)$': '<rootDir>/src/utils/$1',
    '^templates/(.*)$': '<rootDir>/src/templates/$1',
    '^api/(.*)$': '<rootDir>/src/api/$1',
    '^pages/(.*)$': '<rootDir>/src/pages/$1',
    '^graphql/(.*)$': '<rootDir>/src/graphql/$1',
  },
  testEnvironment: 'jsdom',
  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[tj]s?(x)'],
  testPathIgnorePatterns: ['/node_modules/', '/.next/', '/.out/', '/public/'],
  setupFilesAfterEnv: ['<rootDir>/.jest/setup-tests.js'],
};

module.exports = createJestConfig(customJestConfig);
