/*---
description: jillclimb typed_factory::content_type_at_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function typeError(f) {
  try {
    f();
    return false;
  } catch (e) {
    return e instanceof TypeError;
  }
}
let empty = new BigInt64Array(0), source = BigInt64Array.of(-2n);
checkEval(typeError(() => new Uint8Array(empty))
  && Uint8Array.from(empty).length === 0
  && BigInt64Array.from(new Uint8Array(0)).length === 0
  && typeError(() => Uint8Array.from(source))
  && Uint8Array.from(source, Number)[0] === 254
  && BigInt64Array.from(Uint8Array.of(254), BigInt)[0] === 254n, "true");


;__ce.end(undefined);
