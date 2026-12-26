/*---
description: js_interpreter es2023_features::should_pass_element_index_and_array_to_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [10, 20, 30];
        let lastElement, lastIndex, sameArray;
        arr.findLast((el, idx, ar) => {
          lastElement = el;
          lastIndex = idx;
          sameArray = ar === arr;
          return el === 20;
        });
        checkEval(JSON.stringify({el: lastElement, idx: lastIndex, same: sameArray}), "{\"el\":20,\"idx\":1,\"same\":true}");
      

;__ce.end(undefined);
