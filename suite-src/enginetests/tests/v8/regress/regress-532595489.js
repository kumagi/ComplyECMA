/*---
description: v8 mjsunit/regress/regress-532595489.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const re = /(?:)/;

function Species() {
  return re;
}

const pseudo_re = {
  flags: 'g',
  lastIndex: 1073741823,
  constructor: { [Symbol.species]: Species },
};

const result = RegExp.prototype[Symbol.matchAll].call(pseudo_re, '').next();
assertEquals({ value: [''], done: false }, result);
assertEquals(1073741824, re.lastIndex);

;__ce.end(undefined);
