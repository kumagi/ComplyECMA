/*---
description: js_interpreter es2018_features::should_match_words_not_preceded_by_negation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<!not )\bvalid\b/;
          checkEval(regex.test('this is valid'), "true");
        

;__ce.end(undefined);
