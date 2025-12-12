const { resolve } = require('path');
const hq = require('alias-hq');

require('dotenv').config({
    path: resolve(__dirname, '.env'),
});

/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
    testEnvironment: 'node',
    testPathIgnorePatterns: [
        'build',
    ],
    transform: {
        '^.+\\.m?[tj]s$': '@swc/jest',
    },
    moduleNameMapper: hq.get('jest'),
    collectCoverage: true,
    collectCoverageFrom: [
        'src/{utils,}/**/*.{ts,js,mjs}',
        'src/modules/**/resolvers.{ts,js,mjs}',
        'src/modules/**/mappers/*.{ts,js,mjs}',
        '!src/utils/testing.ts',
        '!src/**/index.{ts,js,mjs}',
        '!src/**/*.mock.{ts,js,mjs}',
        '!src/**/*.d.ts',
    ]
};
