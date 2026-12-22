/*---
description: jillclimb activation_snapshot::argument_aliases_survive_restore_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function pair(x, x) {
  const args = arguments;
  arguments = null;
  return { args, read: () => x, set: v => x = v };
}
const a = pair(1, 2), b = pair(3), c = pair(4, 5), d = pair(6, 7);
const later = { a };
a.set(later);
a.args.callee = 0;
a.args.length = 0;
c.args[1] = 88888888888888888888n;
checkEval(a.args[1] === later && b.read() === undefined && c.read() === c.args[1], "true");


;__ce.end(undefined);
