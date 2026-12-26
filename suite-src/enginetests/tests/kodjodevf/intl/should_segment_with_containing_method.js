/*---
description: js_interpreter intl::should_segment_with_containing_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const segmenter = new Intl.Segmenter('en-US', { granularity: 'word' });
          const segments = segmenter.segment('hello world');
          const atZero = segments.containing(0);
          checkEval(atZero ? atZero.segment : '', "hello");
        

;__ce.end(undefined);
