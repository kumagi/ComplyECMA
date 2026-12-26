/*---
description: js_interpreter object_literals::object_example
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function createUser(name, age) {
          return {
            name: name,
            age: age,
            greet: function() {
              return "Hi, I'm " + this.name;
            },
            getInfo: function() {
              return {
                name: this.name,
                age: this.age,
                adult: this.age >= 18
              };
            }
          };
        }
        
        var user = createUser("Emma", 25);
        console.log("User:", user.name, user.age);
        checkEval(user.name, "Emma");
      

;__ce.end(undefined);
