/*---
description: v8 mjsunit/harmony/logical-assignment-function-name.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2020 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.


{
  let x = undefined;
  x ??= function() {};

  assertEquals(x.name, "x");
}


{
  let y = false;
  y ||= function() {};

  assertEquals(y.name, "y");
}

{
  let z = true;
  z &&= function() {};

  assertEquals(z.name, "z");
}

;__ce.end(undefined);
