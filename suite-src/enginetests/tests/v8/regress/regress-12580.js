/*---
description: v8 mjsunit/regress/regress-12580.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

class Foo extends function () {
    return new Proxy(Object.create(new.target.prototype), {}); } {
  #bar = 7;
  has() { return #bar in this; }
};

assertTrue((new Foo()).has());

;__ce.end(undefined);
