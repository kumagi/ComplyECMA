/*---
description: js_interpreter es2023_features::should_use_ES2023_methods_in_practical_scenario
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const transactions = [
          {id: 1, amount: 100, date: '2023-01-01'},
          {id: 2, amount: 200, date: '2023-01-02'},
          {id: 3, amount: 150, date: '2023-01-03'},
          {id: 4, amount: 300, date: '2023-01-04'},
          {id: 5, amount: 250, date: '2023-01-05'}
        ];
        
        // Find last transaction over 200
        const lastLarge = transactions.findLast(t => t.amount > 200);
        
        // Get sorted by amount (non-mutating)
        const sortedByAmount = transactions.toSorted((a, b) => a.amount - b.amount);
        
        // Replace middle transaction
        const modified = sortedByAmount.with(2, {id: 99, amount: 999, date: '2023-99-99'});
        
        checkEval(JSON.stringify({
          lastLargeId: lastLarge.id,
          firstInSorted: sortedByAmount[0].amount,
          modifiedMiddle: modified[2].amount
        }), "{\"lastLargeId\":5,\"firstInSorted\":100,\"modifiedMiddle\":999}");
      

;__ce.end(undefined);
