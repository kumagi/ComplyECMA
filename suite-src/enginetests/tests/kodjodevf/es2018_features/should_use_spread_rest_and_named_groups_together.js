/*---
description: js_interpreter es2018_features::should_use_spread_rest_and_named_groups_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const config = { host: 'localhost', port: 3000, timeout: 5000 };
        const { host, ...options } = config;
        const newConfig = { ...options, ssl: true };
        
        const urlRegex = /(?<protocol>https?):\/\/(?<host>[^:]+):(?<port>\d+)/;
        const url = 'http://localhost:3000';
        const match = url.match(urlRegex);
        
        checkEval(match.groups.host === host, "true");
      

;__ce.end(undefined);
