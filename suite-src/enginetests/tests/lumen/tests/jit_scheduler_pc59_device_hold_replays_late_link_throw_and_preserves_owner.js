/*---
description: lumen tests::jit_scheduler_pc59_device_hold_replays_late_link_throw_and_preserves_owner
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'pc59 Device hold: ' + message;
        }
        function oneIncomingDevice() {
          var scheduler = new Scheduler();
          var device = new DeviceTask(scheduler);
          var marker = { value: 137 };
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          packet.a2[0] = marker;
          var current = new TaskControlBlock(
              null, ID_DEVICE_A, 1, packet, device);
          scheduler.blocks[ID_DEVICE_A] = current;
          scheduler.list = current;
          // Do not return packet: after the Active dequeue, Device.v1 must keep its only fixture
          // owner alive across the throwing fallback.
          return [scheduler, device, current, marker];
        }

        var one = oneIncomingDevice();
        var scheduler = one[0], device = one[1], current = one[2], marker = one[3];
        var originalMark = TaskControlBlock.prototype.markAsHeld;
        var markHits = 0, markState = -1, markCount = -1;
        var markQueueNull = false, markCurrent = false, markOwner = false;
        var linkHits = 0, linkState = -1, linkCount = -1;
        var linkCurrent = false, linkOwner = false;

        // The changed nested method is a late precommit miss after pc59 has selected Device.
        // Generic replay installs the observable link accessor only after Active's dequeue,
        // Device.v1 publication, and holdCount's increment, keeping the original TCB shape hot.
        TaskControlBlock.prototype.markAsHeld = function() {
          markHits++;
          markState = this.state;
          markCount = scheduler.holdCount;
          markQueueNull = this.queue === null;
          markCurrent = scheduler.currentTcb === this &&
                        scheduler.currentId === ID_DEVICE_A;
          markOwner = device.v1 !== null && device.v1.a2[0] === marker;
          Object.defineProperty(this, 'link', {
            configurable: true,
            get: function() {
              linkHits++;
              linkState = this.state;
              linkCount = scheduler.holdCount;
              linkCurrent = scheduler.currentTcb === this;
              linkOwner = device.v1 !== null && device.v1.a2[0] === marker;
              throw 'late link boom';
            }
          });
          return originalMark.call(this);
        };

        var error = '';
        try { scheduler.schedule(); } catch (e) { error = e; }
        TaskControlBlock.prototype.markAsHeld = originalMark;
        check(error === 'late link boom', 'late link throw propagated');
        check(markHits === 1 && markState === STATE_RUNNING && markCount === 1 &&
              markQueueNull && markCurrent && markOwner,
              'mark entry saw prior effects once');
        check(linkHits === 1 && linkState === STATE_HELD && linkCount === 1 &&
              linkCurrent && linkOwner,
              'link getter saw held effects once');
        check(current.queue === null && current.state === STATE_HELD &&
              scheduler.holdCount === 1,
              'Active and hold state retained');
        check(scheduler.currentId === ID_DEVICE_A &&
              scheduler.currentTcb === current && scheduler.list === current,
              'throw stopped outer current assignment');
        check(current.task === device && device.scheduler === scheduler &&
              device.v1 !== null && device.v1.link === null &&
              device.v1.id === ID_WORKER && device.v1.a2[0] === marker &&
              marker.value === 137,
              'packet payload and owners survived');
        'ok'
        
});

;__ce.end(undefined);
