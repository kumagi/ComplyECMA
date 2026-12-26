/*---
description: js_interpreter flatmap_comprehensive::should_work_with_complex_transformations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const data = [
          {name: 'Alice', scores: [85, 90]},
          {name: 'Bob', scores: [75, 80]}
        ];
        const allScores = data.flatMap(person => person.scores);
        checkEval(JSON.stringify(allScores), "[85,90,75,80]");
      

;__ce.end(undefined);
