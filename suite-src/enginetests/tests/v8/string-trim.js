/*---
description: v8 mjsunit/string-trim.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Copyright 2018 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertEquals('trim',      String.prototype.trim.name);
assertEquals('trimStart', String.prototype.trimStart.name);
assertEquals('trimStart', String.prototype.trimLeft.name);
assertEquals('trimEnd',   String.prototype.trimEnd.name);
assertEquals('trimEnd',   String.prototype.trimRight.name);

;__ce.end(undefined);
