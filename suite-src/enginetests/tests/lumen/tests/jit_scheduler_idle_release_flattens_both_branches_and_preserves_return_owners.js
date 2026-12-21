/*---
description: lumen tests::jit_scheduler_idle_release_flattens_both_branches_and_preserves_return_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'idle release owners: ' + message;
        }
        function oneIdle(v1, count, id, targetState, targetPriority, currentPriority) {
          var scheduler = new Scheduler();
          var current = new TaskControlBlock(null, ID_IDLE, currentPriority, null, {});
          current.state = STATE_RUNNING;
          var target = new TaskControlBlock(null, id, targetPriority, null, {marker: 77});
          target.state = targetState;
          scheduler.blocks[id] = target;
          scheduler.currentTcb = current;
          return {
            scheduler: scheduler,
            idle: new IdleTask(scheduler, v1, count),
            current: current,
            target: target,
            id: id
          };
        }

        var even = oneIdle(2, 2, ID_DEVICE_A,
                           STATE_HELD | STATE_RUNNABLE, 3, 2);
        var evenResult = even.idle.run(null);
        check(evenResult === even.target, 'even return identity');
        check(even.idle.count === 1 && even.idle.v1 === 1, 'even numerics');
        check(even.target.state === STATE_RUNNABLE, 'even state');
        check(even.scheduler.currentTcb === even.current, 'even current untouched');

        var odd = oneIdle(3, 2, ID_DEVICE_B,
                          STATE_HELD | STATE_SUSPENDED | STATE_RUNNABLE, 4, 2);
        var oddResult = odd.idle.run(null);
        check(oddResult === odd.target, 'odd return identity');
        check(odd.idle.count === 1 && odd.idle.v1 === ((3 >> 1) ^ 0xD008),
              'odd numerics');
        check(odd.target.state === (STATE_SUSPENDED | STATE_RUNNABLE), 'odd state');

        // Drop every source owner after return. The returned Value must retain its own Rc.
        even.scheduler.blocks[even.id] = null;
        even.target = null;
        check(evenResult.task.marker === 77 && evenResult.priority === 3,
              'returned target remains owned');

        // count==1 is the final hold and must replay the untouched ordinary function.
        var finalCase = oneIdle(9, 1, ID_DEVICE_A, STATE_HELD, 1, 2);
        var tail = new TaskControlBlock(null, ID_WORKER, 1, null, {});
        finalCase.current.link = tail;
        var finalResult = finalCase.idle.run(null);
        check(finalResult === tail && finalCase.idle.count === 0, 'final hold return');
        check(finalCase.scheduler.holdCount === 1 &&
              finalCase.current.state === STATE_HELD, 'final hold effects');
        check(finalCase.idle.v1 === 9, 'final hold leaves v1');

        // Unsupported outcomes replay from pc0 and apply their ordinary effects exactly once.
        var low = oneIdle(2, 2, ID_DEVICE_A, STATE_HELD, 1, 2);
        var lowResult = low.idle.run(null);
        check(lowResult === low.current && low.idle.count === 1 && low.idle.v1 === 1,
              'nonpreempt replay');
        check(low.target.state === STATE_RUNNING, 'nonpreempt mark');
        var missing = oneIdle(2, 2, ID_DEVICE_A, STATE_HELD, 3, 2);
        missing.scheduler.blocks[ID_DEVICE_A] = null;
        var missingResult = missing.idle.run(null);
        check(missingResult === null && missing.idle.count === 1 && missing.idle.v1 === 1,
              'missing target replay');

        // IDs and the state mask are live bindings, not constants baked into native code.
        var oldA = ID_DEVICE_A;
        ID_DEVICE_A = 1;
        var liveId = oneIdle(2, 2, ID_DEVICE_A, STATE_HELD, 3, 2);
        check(liveId.idle.run(null) === liveId.target, 'live device id');
        ID_DEVICE_A = oldA;
        var oldMask = STATE_NOT_HELD;
        STATE_NOT_HELD = ~8;
        var liveMask = oneIdle(2, 2, ID_DEVICE_A, 13, 3, 2);
        liveMask.idle.run(null);
        check(liveMask.target.state === 5, 'live not-held mask');

        var oldB = ID_DEVICE_B;
        ID_DEVICE_B = 1;
        var liveOdd = oneIdle(3, 2, ID_DEVICE_B, 13, 3, 2);
        check(liveOdd.idle.run(null) === liveOdd.target, 'live odd device id');
        check(liveOdd.idle.v1 === ((3 >> 1) ^ 0xD008) && liveOdd.target.state === 5,
              'live odd values');
        ID_DEVICE_B = oldB;
        STATE_NOT_HELD = oldMask;

        // Signed ToInt32 shifts stay on the fast path for both branches.
        var signedOdd = oneIdle(-1, 2, ID_DEVICE_B, STATE_HELD, 3, 2);
        signedOdd.idle.run(null);
        check(signedOdd.idle.v1 === ((-1 >> 1) ^ 0xD008), 'signed odd shift');
        var signedEven = oneIdle(-2147483648, 2, ID_DEVICE_A, STATE_HELD, 3, 2);
        signedEven.idle.run(null);
        check(signedEven.idle.v1 === -1073741824, 'signed even shift');

        // target===current is the equal-priority/nonpreempting ownership case and must replay.
        var alias = oneIdle(2, 2, ID_DEVICE_A, STATE_HELD, 3, 2);
        alias.current.priority = 3;
        alias.current.state = STATE_HELD;
        alias.scheduler.blocks[ID_DEVICE_A] = alias.current;
        var aliasResult = alias.idle.run(null);
        check(aliasResult === alias.current && alias.current.state === STATE_RUNNING,
              'target current alias');
        check(alias.idle.count === 1 && alias.idle.v1 === 1, 'alias effects once');
        'ok'
        
});

;__ce.end(undefined);
