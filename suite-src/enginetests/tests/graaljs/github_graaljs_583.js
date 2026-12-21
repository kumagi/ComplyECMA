/*---
description: graaljs github_graaljs_583.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2022, 2022, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

// Tests the handling of function declarations in switch statement
// as reported by https://github.com/oracle/graaljs/issues/583



function z(x) {
    switch(x) {
        case 1:
            function f() { return 1; }
            break;
        case 2:
            function f() { return 2; }
            break;
    }
    return f();
}

assertSame(2, z(1));
assertSame(2, z(2));

;__ce.end(undefined);
