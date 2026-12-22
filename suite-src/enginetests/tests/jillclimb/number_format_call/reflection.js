/*---
description: jillclimb number_format_call::reflection
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var rules = new Intl.PluralRules(["qaa", "en-u-ca-japanese"], {
  type: "ordinal",
});
var first = rules.resolvedOptions();
var second = rules.resolvedOptions();
first.pluralCategories[0] = "wrong";
var supported = Intl.PluralRules.supportedLocalesOf(["en-us", "fr", "en-US"]);
function same(list, expected) {
  if (!Array.isArray(list) || list.length !== expected.length) return false;
  for (var i = 0; i < list.length; i++) {
    if (list[i] !== expected[i]) return false;
  }
  return true;
}
checkEval(first !== second && second.locale === "en" && second.notation === "standard"
  && same(second.pluralCategories, ["one", "two", "few", "other"])
  && same((new Intl.PluralRules()).resolvedOptions().pluralCategories, [
    "one",
    "other",
  ])
  && same(Object.keys(second), [
    "locale",
    "type",
    "notation",
    "minimumIntegerDigits",
    "minimumFractionDigits",
    "maximumFractionDigits",
    "pluralCategories",
    "roundingIncrement",
    "roundingMode",
    "roundingPriority",
    "trailingZeroDisplay",
  ])
  && same(supported, ["en-US", "fr"]), "true");


;__ce.end(undefined);
