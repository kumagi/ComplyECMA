/*---
description: js_interpreter typed_arrays_iterator::iterator_exhaustion
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int8Array([1, 2]);
        const iterator = arr[Symbol.iterator]();
        
        iterator.next(); // {value: 1, done: false}
        iterator.next(); // {value: 2, done: false}
        const final = iterator.next(); // {value: undefined, done: true}
        
        checkEval(final.done, "true");
      

;__ce.end(undefined);
