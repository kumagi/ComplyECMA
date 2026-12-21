/*---
description: v8 mjsunit/regress/regress-crbug-599073-3.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

Object.defineProperty(Number.prototype, "v", {get:constructor});

function foo(b) { return b.v; }

foo(2);
foo(3);
foo(4);

;__ce.end(undefined);
