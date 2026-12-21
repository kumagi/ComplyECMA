/*---
description: v8 mjsunit/regress/regress-438732677.js
info: source=v8-mjsunit license=BSD-3-Clause rev=1abfef69
includes: [host.js, mjsunit.js]
flags: [noStrict, async]
---*/
// Copyright 2025 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

const inner_module_source = "print('executing inner module');";

const outer_module_source =`
const inner_url = "data:text/javascript,${inner_module_source}";
import(inner_url);
`

const url = `data:text/javascript,${outer_module_source}`;
import(url);

;__ce.end(undefined, $DONE);
