/*---
description: v8 mjsunit/es6/proxies-global-reference.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var failing_proxy = new Proxy({}, new Proxy({}, {
  get() { throw "No trap should fire" }}));

assertThrows(() => Object.setPrototypeOf(Object.prototype, failing_proxy), TypeError);
assertThrows(()=>a, ReferenceError);

;__ce.end(undefined);
