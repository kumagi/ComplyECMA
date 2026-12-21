/*---
description: v8 mjsunit/regress/regress-481519344.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --stack-size=100

const MAX_PARAMS = 6500;
const args = new Array(MAX_PARAMS).fill('a').map((v, i) => v + i).join(',');
const gen = eval(`(function* (${args}) { yield 42; })`);

const it = gen();

function triggerNearLimit() {
  try {
    triggerNearLimit();
  } catch (e) {
    it.next();
  }
}

triggerNearLimit();

;__ce.end(undefined);
