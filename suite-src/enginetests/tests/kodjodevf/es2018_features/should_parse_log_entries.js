/*---
description: js_interpreter es2018_features::should_parse_log_entries
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const log = '[INFO] Starting process';
          const regex = /(?<=\[INFO\] )\w+/;
          const match = log.match(regex);
          checkEval(match ? match[0] : null, "Starting");
        

;__ce.end(undefined);
