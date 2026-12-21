/*---
description: v8 mjsunit/regress/regress-383781940.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2024 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --allow-natives-syntax

// Create a Int32 heap slot in script context.
let a = 0;
a = 0x4fff0000;

function foo(o) {
  // Forces the load to be through the runtime C++ code.
  with (o) {
    return a != null;
  }
}
foo({});

;__ce.end(undefined);
