/*---
description: js_interpreter private_methods_static_fields::Static_initialization_with_private_members
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class App {
            static #initialized = false;
            static #config = null;
            
            static #setConfig() {
              App.#config = { version: '1.0' };
              App.#initialized = true;
            }
            
            static init() {
              if (!App.#initialized) {
                App.#setConfig();
              }
              return App.#initialized;
            }
            
            static getVersion() {
              if (App.#config) {
                return App.#config.version;
              }
              return null;
            }
          }
          
          const init1 = App.init();
          const version = App.getVersion();
          const init2 = App.init();
          
          checkEval([init1, version, init2], "true,1.0,true");
        

;__ce.end(undefined);
