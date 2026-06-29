# 622. Design Circular Queue

**Medium**

## Problem

Design your implementation of a **circular queue**.

A circular queue is a linear data structure in which operations follow the **FIFO (First In, First Out)** principle, and the last position is connected back to the first position to form a circle. It is also known as a **Ring Buffer**.

One of the main advantages of a circular queue is that it can reuse the empty spaces at the front of the queue. In a normal queue, once the queue becomes full, no more elements can be inserted even if there is unused space at the front. A circular queue overcomes this limitation.

Implement the `MyCircularQueue` class:

- `MyCircularQueue(int k)` Initializes the queue with a maximum size of `k`.
- `int Front()` Returns the front element of the queue. If the queue is empty, return `-1`.
- `int Rear()` Returns the last element of the queue. If the queue is empty, return `-1`.
- `boolean enQueue(int value)` Inserts `value` into the circular queue. Returns `true` if the operation succeeds.
- `boolean deQueue()` Deletes an element from the circular queue. Returns `true` if the operation succeeds.
- `boolean isEmpty()` Returns `true` if the queue is empty; otherwise, returns `false`.
- `boolean isFull()` Returns `true` if the queue is full; otherwise, returns `false`.

**Note:** You must solve the problem **without using the built-in queue data structure** provided by your programming language.

---

## Example 1

**Input**

```text
["MyCircularQueue", "enQueue", "enQueue", "enQueue", "enQueue",
 "Rear", "isFull", "deQueue", "enQueue", "Rear"]

[[3], [1], [2], [3], [4], [], [], [], [4], []]
```

**Output**

```text
[null, true, true, true, false, 3, true, true, true, 4]
```

**Explanation**

```text
MyCircularQueue myCircularQueue = new MyCircularQueue(3);

myCircularQueue.enQueue(1); // return true
myCircularQueue.enQueue(2); // return true
myCircularQueue.enQueue(3); // return true
myCircularQueue.enQueue(4); // return false

myCircularQueue.Rear();     // return 3
myCircularQueue.isFull();   // return true

myCircularQueue.deQueue();  // return true
myCircularQueue.enQueue(4); // return true

myCircularQueue.Rear();     // return 4
```

---

## Constraints

- `1 <= k <= 1000`
- `0 <= value <= 1000`
- At most `3000` calls will be made to:
  - `enQueue`
  - `deQueue`
  - `Front`
  - `Rear`
  - `isEmpty`
  - `isFull`