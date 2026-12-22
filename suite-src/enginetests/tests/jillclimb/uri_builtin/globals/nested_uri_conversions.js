/*---
description: jillclimb uri_builtin::globals::nested_uri_conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let events = "";
const input = new Proxy(
  {},
  {
    get(target, key, receiver) {
      if (key !== Symbol.toPrimitive || receiver !== input) throw 1;
      events += "get;";
      return function(hint) {
        if (this !== input) throw 2;
        events += hint + ";";
        try {
          encodeURI("\uD800");
        } catch (e) {
          if (!(e instanceof URIError)) throw e;
          events += "caught;";
        }
        return "%2f" + encodeURIComponent({
          toString() {
            events += "inner;";
            return "\u{10000}";
          },
        });
      };
    },
  },
);
try {
  new decodeURI(input);
} catch (e) {
  if (!(e instanceof TypeError)) throw e;
  events += "new;";
}
checkEval(decodeURI(input) === "%2f\u{10000}"
  && decodeURIComponent(input) === "/\u{10000}"
  && events === "new;get;string;caught;inner;get;string;caught;inner;", "true");


;__ce.end(undefined);
