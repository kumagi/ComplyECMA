/*---
description: v8 mjsunit/array-join-element-tostring-prototype-side-effects.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function ArrayPrototypeChanged() {
  const el = {
    toString() {
      Array.prototype[1] = '2';
      return '1';
    }
  };
  const a = [el, ,3];
  assertSame("123", a.join(''));
})();

;__ce.end(undefined);
