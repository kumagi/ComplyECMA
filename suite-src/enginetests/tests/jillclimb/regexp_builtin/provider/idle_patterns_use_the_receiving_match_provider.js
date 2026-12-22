/*---
description: jillclimb regexp_builtin::provider::idle_patterns_use_the_receiving_match_provider
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var pattern = /(ab+)/g, alias = pattern;
checkEval(alias.lastIndex = 1, "1");


;__ce.end(undefined);
