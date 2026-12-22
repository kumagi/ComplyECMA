/*---
description: jillclimb compatibility::corpus::deferred
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// A new spelling after a slice must join the deferred string index.
const source = "prefix:deferred-37";
const key = source.slice(7);
const label = key + "!";

// A proxy checks the constructor behind both bound wrappers on restore.
function Tag(prefix, suffix) { this.text = prefix + suffix; }
const Wrapped = new Proxy(Tag.bind(null, key).bind(null), {});
const saved = new Wrapped("!");
checkEval(saved.text === label, "true");


;__ce.end(undefined);
