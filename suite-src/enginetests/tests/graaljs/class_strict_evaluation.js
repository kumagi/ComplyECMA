/*---
description: graaljs class_strict_evaluation.js
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [noStrict]
---*/
/*
 * Copyright (c) 2026, 2026, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * Tests that class heritage and computed property names are evaluated in strict mode,
 * including in classes with private fields.
 */



assertThrows(() => {
    class C extends (Object.preventExtensions({}).property = 42) {
    }
}, TypeError);

assertThrows(() => {
    class C {
        [Object.preventExtensions({}).property = 42]() {
        }
    }
}, TypeError);

assertThrows(() => {
    class C {
        #privateField;

        [Object.preventExtensions({}).property = 42]() {
        }
    }
}, TypeError);

;__ce.end(undefined);
