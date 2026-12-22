/*---
description: jillclimb locale_array::converted_elements
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const locale = new Intl.Locale("en-US");
locale.toString = function() {
  throw 9;
};
const tags = [
  locale,
  {
    toString() {
      return NaN;
    },
  },
  {
    toString() {
      return false;
    },
  },
  "en-US",
];
checkEval(Intl.getCanonicalLocales(locale)[0] === "en-US"
  && Intl.getCanonicalLocales(tags).join() === "en-US,nan,false", "true");


;__ce.end(undefined);
