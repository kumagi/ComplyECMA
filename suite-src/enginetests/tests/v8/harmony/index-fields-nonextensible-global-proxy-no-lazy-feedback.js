/*---
description: v8 mjsunit/harmony/index-fields-nonextensible-global-proxy-no-lazy-feedback.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js, v8-harmony-index-fields-nonextensible-global-proxy.js]
flags: [noStrict]
---*/
// Copyright 2022 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --no-lazy-feedback-allocation

d8.file.execute('test/mjsunit/harmony/index-fields-nonextensible-global-proxy.js');

;__ce.end(undefined);
