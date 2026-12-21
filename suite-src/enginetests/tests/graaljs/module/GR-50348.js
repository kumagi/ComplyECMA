/*---
description: graaljs module/GR-50348.mjs
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [module]
---*/
/*
 * Copyright (c) 2023, 2023, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

/**
 * Regression test of the parsing of 'async' member of an object literal.
 *
 * @option v8-compat
 */

var async = 42;
export default { async
}

;__ce.end(undefined);
