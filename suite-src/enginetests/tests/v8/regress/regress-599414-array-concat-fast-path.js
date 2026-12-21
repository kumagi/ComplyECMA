/*---
description: v8 mjsunit/regress/regress-599414-array-concat-fast-path.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var largeArray = 'x'.repeat(999).split('');
var a = largeArray;

assertThrows(() => {
  for (;;) {
    a = a.concat(a, a, a, a, a);
  }}, RangeError);

;__ce.end(undefined);
