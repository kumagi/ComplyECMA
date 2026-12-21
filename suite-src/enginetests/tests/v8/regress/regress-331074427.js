/*---
description: v8 mjsunit/regress/regress-331074427.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const kMaxStringLengths = [
  (1 << 28) - 16,  // 32 bit
  (1 << 29) - 24,  // 64 bit
];

let exception;
for (let length of kMaxStringLengths) {
  let long_string = '"' + new Array(length - 2).join('x');
  try {
    String.prototype.link(long_string);
  } catch (e) {
    exception = e;
    break;
  }
}

assertException(exception, RangeError, 'Invalid string length');

;__ce.end(undefined);
