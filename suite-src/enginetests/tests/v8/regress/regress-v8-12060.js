/*---
description: v8 mjsunit/regress/regress-v8-12060.mjs
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [module, async]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-fuzzy-module-file-extensions

const paths = [
  ".",
  "..",
  "...",
  "/",
  "/..",
  "/../..",
  "../..",
  "./..",
  "./../",
  "./../..",
];

const results = await Promise.allSettled(
    paths.map(path => import(path + "/___._._")));
for (let result of results) {
  assertEquals(result.status, 'rejected');
}

;__ce.end(undefined, $DONE);
