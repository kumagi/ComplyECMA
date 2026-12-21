/*---
description: v8 mjsunit/regress/regress-crbug-552342545.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const proxy = new Proxy([], {
  get(t, p) {
    if (p === 'length') throw new Error('stopped_early');
    return Reflect.get(t, p);
  }
});

const o = [];
o.length = 2000000000;
o[0] = proxy;

assertThrows(() => {
  o.flat({
    valueOf() {
      o.length = 8;
      o.fill(proxy);
      return 1;
    }
  });
}, Error, 'stopped_early');

;__ce.end(undefined);
