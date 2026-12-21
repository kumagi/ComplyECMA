/*---
description: qjs test_string_exports.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
// Test ES2020 string export/import names
import * as mod from "./tests-fixture_string_exports_FIXTURE.js";

// Test string import names
import { "string-export-1" as str1 } from "./tests-fixture_string_exports_FIXTURE.js";
import { "string-export-2" as str2 } from "./tests-fixture_string_exports_FIXTURE.js";
import { "string-name" as strMixed } from "./tests-fixture_string_exports_FIXTURE.js";

// Test regular imports still work
import { regularExport, normalName } from "./tests-fixture_string_exports_FIXTURE.js";

// Verify values
assert(str1, "value-1");
assert(str2, "value-2");
assert(strMixed, "mixed-value");
assert(regularExport, "regular");
assert(normalName, "mixed-value");

// Verify module namespace has string-named exports
assert(mod["string-export-1"], "value-1");
assert(mod["string-export-2"], "value-2");
assert(mod["string-name"], "mixed-value");
assert(mod.regularExport, "regular");
assert(mod.normalName, "mixed-value");

;__ce.end(undefined, $DONE);
