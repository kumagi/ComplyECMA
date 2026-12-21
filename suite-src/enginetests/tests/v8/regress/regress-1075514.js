/*---
description: v8 mjsunit/regress/regress-1075514.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const re = /$/;

// The runtime path (Runtime::kRegExpExec).
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Runtime / compilation to generated code.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Generated code.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Once again just because we can.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

;__ce.end(undefined);
