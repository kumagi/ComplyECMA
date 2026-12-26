/*---
description: js_interpreter intl::should_create_a_date_range_formatter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function formatDateRange(start, end, locale) {
            const fmt = new Intl.DateTimeFormat(locale, {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });
            return fmt.format(start) + ' - ' + fmt.format(end);
          }
          
          const start = new Date(2024, 0, 15);
          const end = new Date(2024, 0, 20);
          const range = formatDateRange(start, end, 'en-US');
          checkEval(range.includes('15') && range.includes('20'), "true");
        

;__ce.end(undefined);
