/*---
description: v8 mjsunit/regress/regress-515252150.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --expose-gc

const r = Realm.create(undefined, {create_own_microtask_queue: true});

for (let i = 0; i < 5; i++) {
  gc();
}

Realm.eval(r, `
  Promise.resolve().then(() => {});
`);

;__ce.end(undefined, $DONE);
