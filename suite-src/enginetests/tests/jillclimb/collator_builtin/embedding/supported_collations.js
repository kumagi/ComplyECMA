/*---
description: jillclimb collator_builtin::embedding::supported_collations
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 0;
const key = {
  toString() {
    count += 1;
    return "collation";
  },
};
const first = Intl.supportedValuesOf(key);
first[0] = null;
const orders = Intl.supportedValuesOf("collation");
const locales = [
  "ar",
  "si",
  "en",
  "en",
  "de",
  "ln",
  "zh-Hant",
  "ko",
  "zh",
  "es",
  "ja",
  "zh",
];
checkEval(count === 1 && first !== orders && orders.length === locales.length
  && orders.join()
    === "compat,dict,emoji,eor,phonebk,phonetic,pinyin,searchjl,stroke,trad,unihan,zhuyin"
  && orders.every((collation, index) =>
    Intl.Collator(locales[index], { collation }).resolvedOptions().collation
    === collation
  ), "true");


;__ce.end(undefined);
