# 141. Linked List Cycle

**Easy**

## Problem

Given the `head` of a linked list, determine whether the linked list contains a cycle.

A linked list has a **cycle** if there is a node in the list that can be reached again by continuously following the `next` pointer.

Internally, `pos` is used to indicate the index of the node that the tail's `next` pointer connects to. **Note that `pos` is not passed as a parameter.**

Return:

- `true` if there is a cycle in the linked list.
- `false` otherwise.

---

## Examples

### Example 1

**Input**

```text
head = [3,2,0,-4], pos = 1
```

**Output**

```text
true
```

**Explanation**

There is a cycle in the linked list, where the tail connects to the **1st** node (0-indexed).

---

### Example 2

**Input**

```text
head = [1,2], pos = 0
```

**Output**

```text
true
```

**Explanation**

There is a cycle in the linked list, where the tail connects to the **0th** node.

---

### Example 3

**Input**

```text
head = [1], pos = -1
```

**Output**

```text
false
```

**Explanation**

There is no cycle in the linked list.

---

## Constraints

- The number of nodes in the list is in the range `[0, 10^4]`.
- `-10^5 <= Node.val <= 10^5`
- `pos` is `-1` or a valid index in the linked list.

---

## Follow-up

Can you solve it using **O(1)** (constant) extra memory?