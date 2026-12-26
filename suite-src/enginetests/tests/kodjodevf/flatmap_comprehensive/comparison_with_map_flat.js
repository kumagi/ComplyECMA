/*---
description: js_interpreter flatmap_comprehensive::comparison_with_map_flat
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        
        // Using flatMap
        const flatMapResult = arr.flatMap(x => [x, x * 2]);
        
        // Using map + flat
        const mapFlatResult = arr.map(x => [x, x * 2]).flat();
        
        checkEval(JSON.stringify(flatMapResult) === JSON.stringify(mapFlatResult), "true");
      

;__ce.end(undefined);
