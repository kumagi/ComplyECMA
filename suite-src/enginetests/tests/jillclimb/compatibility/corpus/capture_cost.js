/*---
description: jillclimb compatibility::corpus::capture_cost
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// The old writer compared every pair of duplicate names. The newer v22
// writer records less work than the 127 * 126 extra ticks alone.
// Split one UTF-8 character across the verifier’s 1024-byte reads.
const pattern = /(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>🍎)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>a)|(?<x>b)/u;
function capture(input) { return pattern.exec(input).groups.x; }
checkEval(true, "true");


;__ce.end(undefined);
