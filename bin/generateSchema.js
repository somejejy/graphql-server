#!/usr/bin/env node

const { resolve } = require('path');
const { writeFileSync } = require('fs');

const { config } = require('dotenv');
const { printSubgraphSchema } = require('@apollo/subgraph');

config({
    path: resolve(process.cwd(), 'ci/dev/.env'),
});

const { schema } = require('../build/modules');
writeFileSync(resolve(process.cwd(), 'schema.graphql'), printSubgraphSchema(schema), 'utf8');
