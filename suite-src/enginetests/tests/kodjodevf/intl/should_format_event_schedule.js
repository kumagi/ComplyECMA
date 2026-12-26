/*---
description: js_interpreter intl::should_format_event_schedule
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function formatEventTime(date, locale) {
            const dateFmt = new Intl.DateTimeFormat(locale, {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            });
            
            const timeFmt = new Intl.DateTimeFormat(locale, {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            });
            
            return dateFmt.format(date) + ' at ' + timeFmt.format(date);
          }
          
          const event = new Date(2024, 5, 15, 14, 30);
          const formatted = formatEventTime(event, 'en-US');
          checkEval(formatted.includes('June') && formatted.includes('15'), "true");
        

;__ce.end(undefined);
