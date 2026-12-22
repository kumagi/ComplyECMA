/*---
description: jillclimb regexp::replace_script::source_escapes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const text = "/\u2028\u2029";
const original = new RegExp(text, "v");
const source = original.source;
const restored = new RegExp(source, "v");
checkEval(source === "\\/\\u2028\\u2029"
  && original.toString() === "/" + source + "/v"
  && text.replace(restored, "ok") === "ok", "true");


;__ce.end(undefined);
