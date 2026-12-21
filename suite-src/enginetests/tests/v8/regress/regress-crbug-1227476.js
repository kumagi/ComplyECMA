/*---
description: v8 mjsunit/regress/regress-crbug-1227476.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(
    () => {
      let ar = new Int32Array();
      ar.__defineGetter__(-2, function() {});
    }, TypeError);

;__ce.end(undefined);
