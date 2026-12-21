/*---
description: v8 mjsunit/regexp-override-symbol-split.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var s = "baa";

assertEquals(["b", "", ""], s.split(/a/));

RegExp.prototype[Symbol.split] = () => 42;
assertEquals(42, s.split(/a./));

;__ce.end(undefined);
