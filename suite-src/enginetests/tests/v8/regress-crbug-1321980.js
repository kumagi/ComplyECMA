/*---
description: v8 mjsunit/regress-crbug-1321980.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

try {
  // We're only testing these don't crash. It's platform-dependent which of them throw.
  new ArrayBuffer(1, {maxByteLength: 2147483647});
  new ArrayBuffer(1, {maxByteLength: 9007199254740000});
} catch (e) {

}

;__ce.end(undefined);
