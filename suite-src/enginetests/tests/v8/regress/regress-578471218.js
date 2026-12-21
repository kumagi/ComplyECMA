/*---
description: v8 mjsunit/regress/regress-578471218.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

let re = /(\d)(\d)(\d)/g;
const replacer = {
  toString() {
    re.lastIndex = 0;
    return '';
  }
};
function foo(subject) {
  re.lastIndex = -1;
  return subject.replace(re, replacer);
}
assertEquals('abcdefg', foo('abcdefg123456'));

;__ce.end(undefined);
