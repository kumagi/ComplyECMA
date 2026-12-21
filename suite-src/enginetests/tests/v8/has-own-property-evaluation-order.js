/*---
description: v8 mjsunit/has-own-property-evaluation-order.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2015 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function MyError() {}

assertThrows(function() {
  Object.prototype.hasOwnProperty.call(null, {
    toString() {
      throw new MyError();
    }
  });
}, MyError);

;__ce.end(undefined);
