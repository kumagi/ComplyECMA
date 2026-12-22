/*---
description: jillclimb guest_realm::import_grant_stays_in_the_primary_realm_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  child().exec(\"import('dep')\");\n} catch (e) {\n  42;\n}\n"), "42");

;__ce.end(undefined);
