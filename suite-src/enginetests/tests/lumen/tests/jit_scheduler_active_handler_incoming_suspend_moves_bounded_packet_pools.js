/*---
description: lumen tests::jit_scheduler_active_handler_incoming_suspend_moves_bounded_packet_pools
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active Handler incoming suspend: ' + message;
        }
        function deviceBurst() {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var p3 = new Packet(null, ID_WORKER, KIND_DEVICE);
          var p2 = new Packet(p3, ID_WORKER, KIND_DEVICE);
          var p1 = new Packet(p2, ID_WORKER, KIND_DEVICE);
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, p1, handler);
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          // Do not return any packet root. Each incoming C.queue owner must move into v2/the
          // previous tail before its source is removed, including across same-record resumes.
          return [scheduler, handler, current];
        }
        var devices = deviceBurst();
        devices[0].schedule();
        var p1 = devices[1].v2, p2 = p1.link, p3 = p2.link;
        check(p1 !== null && p2 !== null && p3 !== null && p3.link === null,
              'DEVICE depth 0/1/2 chain');
        check(p1.id === ID_WORKER && p2.id === ID_WORKER && p3.id === ID_WORKER,
              'DEVICE owners survived');
        check(devices[2].queue === null && devices[2].state === STATE_SUSPENDED,
              'null successor final state');
        check(devices[0].currentId === ID_HANDLER_A &&
              devices[0].currentTcb === null && devices[0].queueCount === 0,
              'DEVICE scheduler result');

        // A non-Null successor makes the collapsed run+suspend state exactly
        // SUSPENDED_RUNNABLE. The next packet's throwing link getter checkpoints that state
        // before its own TaskControlBlock.run can advance the queue.
        var linkGets = 0;
        var successor = {};
        Object.defineProperty(successor, 'link', {
          get: function() { linkGets++; throw 'successor link'; }, configurable: true
        });
        var successorScheduler = new Scheduler();
        var successorHandler = new HandlerTask(successorScheduler);
        var first = new Packet(successor, ID_WORKER, KIND_DEVICE);
        var successorCurrent = new TaskControlBlock(
            null, ID_HANDLER_A, 2, first, successorHandler);
        successorScheduler.blocks[ID_HANDLER_A] = successorCurrent;
        successorScheduler.list = successorCurrent;
        var successorError = '';
        try { successorScheduler.schedule(); } catch (e) { successorError = e; }
        check(successorError === 'successor link' && linkGets === 1,
              'successor replay once');
        check(successorCurrent.queue === successor &&
              successorCurrent.state === STATE_SUSPENDED_RUNNABLE,
              'non-Null successor pending state');
        check(successorHandler.v2 === first && first.link === null,
              'successor/P owner moves');

        function workCase(withHead) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var incoming = new Packet(null, ID_HANDLER_A, KIND_WORK);
          var head = withHead ? new Packet(null, ID_HANDLER_A, KIND_WORK) : null;
          if (head !== null) handler.v1 = head;
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, incoming, handler);
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          return [scheduler, handler, current, head];
        }
        var empty = workCase(false);
        empty[0].schedule();
        check(empty[1].v1 !== null && empty[1].v1.link === null &&
              empty[1].v1.a1 === 0, 'WORK empty v1');
        check(empty[2].queue === null && empty[2].state === STATE_SUSPENDED &&
              empty[0].currentTcb === null, 'WORK empty suspend');

        var one = workCase(true), head = one[3];
        one[0].schedule();
        check(one[1].v1 === head && head.link !== null && head.link.link === null &&
              head.a1 === 0, 'WORK one-node append');
        check(one[2].queue === null && one[2].state === STATE_SUSPENDED &&
              one[0].currentId === ID_HANDLER_A && one[0].queueCount === 0,
              'WORK one-node suspend');
        'ok'
        
});

;__ce.end(undefined);
