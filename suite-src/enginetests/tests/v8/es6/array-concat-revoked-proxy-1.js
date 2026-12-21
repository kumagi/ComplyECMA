/*---
description: v8 mjsunit/es6/array-concat-revoked-proxy-1.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2016 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function testConcatRevokedProxyToArrayInPrototype() {
  "use strict";
  var handler = {
    get(_, name) {
      if (name === Symbol.isConcatSpreadable) {
        p.revoke();
      }
      return target[name];
    }
  }

  var p = Proxy.revocable([], handler);
  var target = { __proto__: p.proxy };
  assertThrows(function() { [].concat(target); }, TypeError);
})();

;__ce.end(undefined);
