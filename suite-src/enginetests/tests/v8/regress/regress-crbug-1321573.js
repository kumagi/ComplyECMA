/*---
description: v8 mjsunit/regress/regress-crbug-1321573.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let obj = { 'abcdefghijklmnopqrst': 'asdf' };
let consstring_key = 'abcdefghijklmnopqrstuvwxyz'.substring(0,20);

assertTrue(obj.hasOwnProperty(consstring_key));

;__ce.end(undefined);
