/*---
description: js_interpreter bitwise_operators::Flags_management
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const FLAG_READ = 1 << 0;
          const FLAG_WRITE = 1 << 1;
          const FLAG_EXECUTE = 1 << 2;
          
          let permissions = 0;
          permissions |= FLAG_READ;
          permissions |= FLAG_WRITE;
          
          const canRead = (permissions & FLAG_READ) !== 0;
          const canWrite = (permissions & FLAG_WRITE) !== 0;
          const canExecute = (permissions & FLAG_EXECUTE) !== 0;
          
          checkEval([canRead, canWrite, canExecute], "true,true,false");
        

;__ce.end(undefined);
