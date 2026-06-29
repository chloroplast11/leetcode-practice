# 232. Implement Queue using Stacks

**Easy**

## Problem

Implement a **first in, first out (FIFO)** queue using only two stacks.

The implemented queue should support all the functions of a normal queue:

- `push`
- `peek`
- `pop`
- `empty`

Implement the `MyQueue` class:

- `MyQueue()` Initializes the queue.
- `void push(int x)` Pushes element `x` to the back of the queue.
- `int pop()` Removes the element from the front of the queue and returns it.
- `int peek()` Returns the element at the front of the queue.
- `boolean empty()` Returns `true` if the queue is empty; otherwise, returns `false`.

### Notes

- You must use only the standard operations of a stack:
  - `push` to top
  - `peek`/`pop` from top
  - `size`
  - `isEmpty`
- If your language does not support a stack natively, you may simulate one using a list or deque, as long as you use only the standard stack operations.

---

## Example 1

**Input**

```text
["MyQueue", "push", "push", "peek", "pop", "empty"]
[[], [1], [2], [], [], []]
```

**Output**

```text
[null, null, null, 1, 1, false]
```

**Explanation**

```text
MyQueue myQueue = new MyQueue();

myQueue.push(1);   // queue is: [1]
myQueue.push(2);   // queue is: [1, 2] (front is on the left)

myQueue.peek();    // return 1
myQueue.pop();     // return 1, queue becomes [2]
myQueue.empty();   // return false
```

---

## Constraints

- `1 <= x <= 9`
- At most `100` calls will be made to `push`, `pop`, `peek`, and `empty`.
- All calls to `pop` and `peek` are valid.

---

## Follow-up

Can you implement the queue such that each operation has **amortized O(1)** time complexity?

In other words, performing `n` operations should take **O(n)** total time, even if a single operation may occasionally take longer.