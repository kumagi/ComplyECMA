/*---
description: v8 mjsunit/regress/regress-707187.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2017 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let i = 0;
let re = /./g;
re.exec = () => {
  if (i++ == 0) return { length: 2 ** 16 };
  return null;
};

"".replace(re);

;__ce.end(undefined);
