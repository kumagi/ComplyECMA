/*---
description: v8 mjsunit/regress/regress-v8-12705.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const r = Realm.create();
const otherPromise = Realm.eval(r, 'Promise.resolve()');

assertThrows(
  () => {
    Promise.prototype.then.call(otherPromise, () => { });
  }, TypeError, 'no access');

;__ce.end(undefined, $DONE);
