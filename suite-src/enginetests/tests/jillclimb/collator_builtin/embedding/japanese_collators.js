/*---
description: jillclimb collator_builtin::embedding::japanese_collators
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const c = Intl.Collator(["ja-JP", "en"]);
const s = Intl.Collator("ja", { usage: "search" });
checkEval(Intl.Collator.supportedLocalesOf(["ja-JP"]).join() === "ja-JP"
  && c.resolvedOptions().locale === "ja"
  && !c.resolvedOptions().ignorePunctuation
  && s.resolvedOptions().locale === "ja"
  && s.resolvedOptions().usage === "search"
  && c.compare("亜", "一") < 0 && s.compare("亜", "一") > 0
  && c.compare("あ", "ア") === 0 && s.compare("あ", "ア") < 0
  && c.compare("あゝ", "ああ") < 0 && "あー".localeCompare("あぁ", "ja") < 0
  && c.compare("Ａ", "A") === 0 && c.compare("㋿", "令和") < 0, "true");


;__ce.end(undefined);
