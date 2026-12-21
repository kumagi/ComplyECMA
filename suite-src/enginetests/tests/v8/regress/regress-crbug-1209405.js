/*---
description: v8 mjsunit/regress/regress-crbug-1209405.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2021 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let ar = new Int32Array();
assertThrows(()=> {
  Object.defineProperty(ar, 1073741824, { get: undefined });
}, TypeError);

assertThrows(()=> {
  Object.defineProperty(ar, 2147483648, { get: undefined });
}, TypeError);

assertThrows(()=> {
  Object.defineProperties(ar, { 1073741824: { get: undefined } });
}, TypeError);

assertThrows(()=> {
  Object.defineProperties(ar, { 2147483648: { get: undefined } });
}, TypeError);

;__ce.end(undefined);
