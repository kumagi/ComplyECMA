/*---
description: v8 mjsunit/iterator-helpers/regress-513276110.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

(function () {
  let helper;

  const iter = {
    next() {
      return { value: 1, done: false };
    },
    return() {
      assertThrows(() => helper.next(), TypeError);
      return { done: true };
    }
  };

  helper = Iterator.from(iter).take(1);
  assertEquals(1, helper.next().value);
  assertEquals(true, helper.next().done);
})();

;__ce.end(undefined);
