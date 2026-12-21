/*---
description: v8 mjsunit/es6/function-prototype-name.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertSame('', Function.prototype.name);

var descr = Object.getOwnPropertyDescriptor(Function.prototype, 'name');
assertFalse(descr.enumerable);
assertTrue(descr.configurable);
assertFalse(descr.writable);
assertSame('', descr.value);

;__ce.end(undefined);
