/*---
description: graaljs module/import_string_star.mjs
info: source=graaljs license=UPL-1.0 rev=0d3eadf1
includes: [host.js, graaljs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/*
 * Copyright (c) 2024, 2024, Oracle and/or its affiliates. All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * Licensed under the Universal Permissive License v 1.0 as shown at http://oss.oracle.com/licenses/upl.
 */

import { star, "*" as bar } from "./fixtures-export_string_star_FIXTURE.js";
if (star !== bar) throw new Error();

;__ce.end(undefined, $DONE);
