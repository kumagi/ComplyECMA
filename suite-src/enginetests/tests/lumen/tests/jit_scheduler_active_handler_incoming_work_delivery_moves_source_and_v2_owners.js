/*---
description: lumen tests::jit_scheduler_active_handler_incoming_work_delivery_moves_source_and_v2_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active Handler WORK delivery: ' + message;
        }
        function oneDelivery(depth, preempt, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 0;
          work.a2[0] = payload;
          var devices = null;
          for (var i = 0; i < depth; i++)
            devices = new Packet(devices, ID_WORKER, KIND_DEVICE);
          handler.v2 = devices;
          var queued = preempt ? null : new Packet(null, ID_WORKER, KIND_DEVICE);
          var targetTask = {
            seen: null,
            run: function(packet) { this.seen = packet; return null; }
          };
          var target = new TaskControlBlock(null, ID_WORKER, preempt ? 3 : 1,
                                            queued, targetTask);
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, work, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          // W and every D are intentionally omitted. Their only source owners must move through
          // C.queue/H.v1 and H.v2/target without a retain or last-owner gap.
          return [scheduler, handler, current, target, targetTask, queued];
        }

        var one = oneDelivery(1, false, 71), q = one[5];
        one[0].schedule();
        var d1 = q.link, w1 = one[1].v1;
        check(d1 !== null && d1.link === null && d1.a1 === 71 &&
              d1.id === ID_HANDLER_A, 'depth-one delivered owner');
        check(w1 !== null && w1.a1 === 1 && w1.link === null &&
              one[1].v2 === null, 'depth-one work/source owners');
        check(one[3].queue === q && one[2].queue === null &&
              one[2].state === STATE_SUSPENDED && one[0].queueCount === 1,
              'one-node nonpreempt');

        var two = oneDelivery(2, true, 72);
        two[0].schedule();
        var first2 = two[4].seen, rest2 = two[1].v2, work2 = two[1].v1;
        check(first2 !== null && first2.link === null && first2.a1 === 72 &&
              first2.id === ID_HANDLER_A, 'depth-two delivered owner');
        check(rest2 !== null && rest2.link === null && work2 !== null &&
              work2.a1 === 1 && work2.link === null, 'depth-two successor/source owners');
        check(two[3].queue === null && two[2].queue === null &&
              two[2].state === STATE_RUNNING && two[0].queueCount === 1,
              'depth-two empty preempt');

        var three = oneDelivery(3, true, 73);
        three[0].schedule();
        var first3 = three[4].seen, rest3 = three[1].v2, work3 = three[1].v1;
        check(first3 !== null && first3.link === null && first3.a1 === 73 &&
              first3.id === ID_HANDLER_A, 'depth-three delivered owner');
        check(rest3 !== null && rest3.link !== null && rest3.link.link === null &&
              work3 !== null && work3.a1 === 1 && work3.link === null,
              'depth-three successor/source owners');
        check(three[2].state === STATE_RUNNING && three[0].currentTcb === null &&
              three[0].queueCount === 1, 'depth-three graph rebuild');
        'ok'
        
});

;__ce.end(undefined);
