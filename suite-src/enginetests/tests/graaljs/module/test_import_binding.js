/*---
description: graaljs module/test_import_binding.mjs
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/*
 * Copyright (c) 2021, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

import { other } from "./module-test_import_binding_other_FIXTURE.js";

const kTestString = 'hello';
globalThis.run = cb => cb();

// true branch has block scope, false branch has not
if (false) {
    const bla = "bla";
    run(() => bla);
} else {
    run(() => {
        run(() => {
                other(kTestString);
            });
        });
}

;__ce.end(undefined, $DONE);
