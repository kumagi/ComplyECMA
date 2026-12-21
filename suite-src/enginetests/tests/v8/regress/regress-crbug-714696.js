/*---
description: v8 mjsunit/regress/regress-crbug-714696.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

if (this.Intl) {
  new Intl.v8BreakIterator();
  new Intl.DateTimeFormat();
  try { console.log({ toString: function() { throw 1; }}); } catch (e) {}
  new Intl.v8BreakIterator();
}

;__ce.end(undefined);
