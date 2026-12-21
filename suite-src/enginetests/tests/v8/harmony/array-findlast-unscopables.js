/*---
description: v8 mjsunit/harmony/array-findlast-unscopables.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


var findLast = 'local findLast';
var findLastIndex = 'local findLastIndex';

var array = [];

with (array) {
  assertEquals('local findLast', findLast);
  assertEquals('local findLastIndex', findLastIndex);
}

;__ce.end(undefined);
