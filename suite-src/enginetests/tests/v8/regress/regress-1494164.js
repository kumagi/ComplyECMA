/*---
description: v8 mjsunit/regress/regress-1494164.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let v1 = Realm.createAllowCrossRealmAccess();
const v2 = v1--;
const v4 = Realm.dispose(v2);
const v6 = this.performance;
v6.measureMemory();

;__ce.end(undefined);
