/*---
description: jillclimb bigint_store::public::rejects_switched_table_and_retries_from_original_bytes_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  alias === o && Number(alias.n);\n} catch (e) {\n  -1;\n}\n"), "-1");

;__ce.end(undefined);
