/*---
description: jillclimb literal::template_source_encoding
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(`󰀀\u{f0000}`, "\udb80\udc00\udb80\udc00");

;__ce.end(undefined);
