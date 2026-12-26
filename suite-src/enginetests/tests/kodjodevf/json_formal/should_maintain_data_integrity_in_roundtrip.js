/*---
description: js_interpreter json_formal::should_maintain_data_integrity_in_roundtrip
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var original = {
            name: "John",
            age: 30,
            active: true,
            hobbies: ["reading", "coding"],
            address: null
          };
          var json = JSON.stringify(original);
          var restored = JSON.parse(json);
          checkEval(restored.name + ":" + restored.age + ":" + restored.active + ":" + restored.hobbies.length, "John:30:true:2");
        

;__ce.end(undefined);
