/*---
description: graaljs GR-76503.js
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



var space = new String(" ");
space.toString = function() {
    throw new Error("space toString");
};

assertThrows(() => JSON.stringify("x", undefined, space), Error, "space toString");

;__ce.end(undefined);
