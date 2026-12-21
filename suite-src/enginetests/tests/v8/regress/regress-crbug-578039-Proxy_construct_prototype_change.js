/*---
description: v8 mjsunit/regress/regress-crbug-578039-Proxy_construct_prototype_change.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


function target() {};

var proxy = new Proxy(target, {
  get() {
    // Reset the initial map of the target.
    target.prototype = 123;
  }});

new proxy();

;__ce.end(undefined);
