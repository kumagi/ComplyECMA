/*---
description: js_interpreter typed_arrays_iterator::multiple_iterators_on_same_TypedArray
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint8Array([1, 2, 3]);
        const iter1 = arr.values();
        const iter2 = arr.values();
        
        const val1 = iter1.next().value;
        const val2 = iter2.next().value;
        
        checkEval(val1 === val2, "true");
      

;__ce.end(undefined);
