/*---
description: v8 mjsunit/regress/regress-681984.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function __f_0() {
  try {
    __f_0();
  } catch(e) {

      Realm.create();
  }
}
__f_0();

;__ce.end(undefined);
