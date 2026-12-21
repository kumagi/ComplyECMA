/*---
description: v8 mjsunit/regress/regress-crbug-469768.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Try several different argument counts to make sure none of them
// sneak through the system of stack checks.

try {
  Array.prototype.concat.apply([], new Array(100000));
} catch (e) {
  // Throwing is fine, just don't crash.
}


try {
  Array.prototype.concat.apply([], new Array(150000));
} catch (e) {
  // Throwing is fine, just don't crash.
}


try {
  Array.prototype.concat.apply([], new Array(200000));
} catch (e) {
  // Throwing is fine, just don't crash.
}


try {
  Array.prototype.concat.apply([], new Array(248000));
} catch (e) {
  // Throwing is fine, just don't crash.
}

;__ce.end(undefined);
