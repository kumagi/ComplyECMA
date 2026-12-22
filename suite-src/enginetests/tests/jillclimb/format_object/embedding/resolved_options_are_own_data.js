/*---
description: jillclimb format_object::embedding::resolved_options_are_own_data
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const formatters = [
  new Intl.Collator("en"),
  new Intl.DateTimeFormat("en", { timeZone: "UTC" }),
  new Intl.DisplayNames("en", { type: "language" }),
  new Intl.DurationFormat("en"),
  new Intl.ListFormat("en"),
  new Intl.NumberFormat("en"),
  new Intl.RelativeTimeFormat("en"),
];
Object.defineProperty(Object.prototype, "locale", {
  set() {
    throw 1;
  },
});
checkEval(formatters.every(f => {
  const a = f.resolvedOptions();
  const d = Object.getOwnPropertyDescriptor(a, "locale");
  a.locale = "changed";
  const b = f.resolvedOptions();
  return Object.getPrototypeOf(a) === Object.prototype
    && Object.keys(a)[0] === "locale" && d.value === "en"
    && d.writable && d.enumerable && d.configurable
    && a !== b && b.locale === "en";
}), "true");


;__ce.end(undefined);
