/*---
description: go-quickjs TestRegExpNestedCountedQuantifiersEnd
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
  [/((a?){2}){0,2}x/, "a"], [/((a?){2}){0,3}a/, "aa"], [/(([a-z]?){2,}){0,3}[a-z]/, "abc"],
  [/((a?){2}){0,1}x/, "a"], [/((a?){2}){2}/, "aaa"], [/((a){2,}){0,3}[a-z]/, "a"],
  [/((a?)*){0,2}b/, "aab"], [/((a??){2}){0,3}a/, "aa"], [/(?=((a?){2}){0,2}x)/, "aax"],
  [/((a?){2}\2){0,3}b/, "aab"], [/((\u{1F600}?){2}){0,3}\u{1F600}/u, "\u{1F600}\u{1F600}"],
  [/(([a-z]?){2,}){0,3}[a-z]/v, "abc"], [/((A?){2}){0,3}a/i, "éaa"],
  [/((é?){2}){0,2}x/, "é"], [/((a?){2}){0,2}x/g, "aaxaxa"],
].map(([re, s]) => {
  let r
  for (let i = 0; i < 5; i++) { re.lastIndex = 0; r = re.exec(s) }
  return r
})), "[null,[\"aa\",\"a\",\"\"],[\"abc\",\"ab\",\"b\"],null,[\"aaa\",\"a\",\"\"],[\"a\",null,null],[\"aab\",\"aa\",\"a\"],[\"aa\",\"a\",\"a\"],[\"\",\"aa\",\"a\"],[\"aab\",\"a\",\"\"],[\"\ud83d\ude00\ud83d\ude00\",\"\ud83d\ude00\",\"\"],[\"abc\",\"ab\",\"b\"],[\"aa\",\"a\",\"\"],null,[\"aax\",\"aa\",\"a\"]]");

;__ce.end(undefined);
