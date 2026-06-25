# 704. Binary Search

**Easy**

## Problem

Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search for `target` in `nums`.

- If `target` exists, return its index.
- Otherwise, return `-1`.

You must write an algorithm with **O(log n)** runtime complexity.

---

## Examples

### Example 1

**Input**

```text
nums = [-1,0,3,5,9,12], target = 9
```

**Output**

```text
4
```

**Explanation**

`9` exists in `nums`, and its index is `4`.

---

### Example 2

**Input**

```text
nums = [-1,0,3,5,9,12], target = 2
```

**Output**

```text
-1
```

**Explanation**

`2` does not exist in `nums`, so return `-1`.

---

## Constraints

- `1 <= nums.length <= 10^4`
- `-10^4 < nums[i], target < 10^4`
- All integers in `nums` are unique.
- `nums` is sorted in ascending order.