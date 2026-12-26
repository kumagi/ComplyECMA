/*---
description: js_interpreter array_includes::should_check_multiple_conditions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fruits = ["apple", "banana", "cherry"];
          const vegetables = ["carrot", "potato"];
          const item = "banana";
          
          const isFruit = fruits.includes(item);
          const isVegetable = vegetables.includes(item);
          
          checkEval(isFruit && !isVegetable, "true");
        

;__ce.end(undefined);
