/*---
description: v8 mjsunit/regress/regress-crbug-1440685.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals(undefined, Reflect.get(new Error(), 'stack', false));
assertEquals(undefined, Reflect.get(new Error(), 'stack', null));
assertEquals(undefined, Reflect.get(new Error(), 'stack', undefined));

;__ce.end(undefined);
