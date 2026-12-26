/*---
description: js_interpreter intl::should_have_resolvedOptions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const collator = new Intl.Collator('en-US', { numeric: true });
          const options = collator.resolvedOptions();
          checkEval(options.numeric, "true");
        
});

testCase(1, function () {
          const rules = new Intl.PluralRules('en-US', { type: 'ordinal' });
          const options = rules.resolvedOptions();
          checkEval(options.type, "ordinal");
        
});

testCase(3, function () {
          const lf = new Intl.ListFormat('en-US', { type: 'disjunction' });
          const options = lf.resolvedOptions();
          checkEval(options.type, "disjunction");
        
});

testCase(4, function () {
          const segmenter = new Intl.Segmenter('en-US', { granularity: 'sentence' });
          const options = segmenter.resolvedOptions();
          checkEval(options.granularity, "sentence");
        
});

;__ce.end(undefined);
