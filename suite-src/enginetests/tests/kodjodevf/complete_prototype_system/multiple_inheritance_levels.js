/*---
description: js_interpreter complete_prototype_system::multiple_inheritance_levels
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function GrandParent() {
            this.level = "grandparent";
          }
          GrandParent.prototype.getLevel = function() {
            return this.level;
          };
          
          function Parent() {
            GrandParent.call(this);
            this.level = "parent";
          }
          Parent.prototype = Object.create(GrandParent.prototype);
          Parent.prototype.constructor = Parent;
          
          function Child() {
            Parent.call(this);
            this.level = "child";
          }
          Child.prototype = Object.create(Parent.prototype);
          Child.prototype.constructor = Child;
          
          var child = new Child();
          var results = [];
          results.push(child instanceof Child);
          results.push(child instanceof Parent);
          results.push(child instanceof GrandParent);
          results.push(child instanceof Object);
          results.push(child.getLevel());
          checkEval(results.join(','), "true,true,true,true,child");
        

;__ce.end(undefined);
