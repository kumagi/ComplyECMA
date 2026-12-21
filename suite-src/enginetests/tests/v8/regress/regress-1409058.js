/*---
description: v8 mjsunit/regress/regress-1409058.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2023 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

for (const invalidLocale of ["", "1", "12", "123", "1234"]) {
  print(invalidLocale);
  assertThrows(() => "".toLocaleUpperCase(invalidLocale), RangeError);
  assertThrows(() => "".toLocaleLowerCase(invalidLocale), RangeError);
}

;__ce.end(undefined);
