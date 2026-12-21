/*---
description: v8 mjsunit/regress/regress-crbug-800810.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

var array = [];
Object.defineProperty(array , 506519, {});
Object.defineProperty(array , 3, {
  get: function () {
      Object.defineProperty(array , undefined, {
   })
  }
});
array.includes(61301);

;__ce.end(undefined);
