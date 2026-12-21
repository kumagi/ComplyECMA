/*---
description: v8 mjsunit/regress/regress-557062659.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --cache=after-execute

var R = Array.of(() => { 'use strict'; return eval('1'); }, "hello_world");
assertEquals("hello_world", R[1]);
assertEquals(1, R[0]());

;__ce.end(undefined);
