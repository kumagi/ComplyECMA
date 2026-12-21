/*---
description: v8 mjsunit/regress/regress-1425616.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
//
// Flags: --stress-lazy-source-positions

eval(`
let foo = 5;
let change_and_read_foo = () => {
  foo = 42;
  (function read_foo(){return foo;})();
};
change_and_read_foo();
`);

;__ce.end(undefined);
