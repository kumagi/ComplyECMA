'use strict';
// write-sources.js — replaces eshost's own: also creates the directories of
// fixtures that live below the test's.
const fs = require('fs').promises;
const path = require('path');

module.exports = async function (sources) {
  for (const dir of new Set(sources.map(([file]) => path.dirname(file)))) {
    await fs.mkdir(dir, { recursive: true });
  }
  return Promise.all(sources.map(([file, data]) => fs.writeFile(file, data)));
};
