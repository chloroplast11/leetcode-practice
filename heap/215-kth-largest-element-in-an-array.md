# 215. Kth Largest Element in an Array

**Medium**

## Problem

Given an integer array `nums` and an integer `k`, return the **kth largest** element in the array.

> **Note:** It is the **kth largest element in the sorted order**, **not** the kth distinct element.

Can you solve it **without sorting**?

---

## Example 1

**Input**

```text
nums = [3,2,1,5,6,4], k = 2
```

**Output**

```text
5
```

---

## Example 2

**Input**

```text
nums = [3,2,3,1,2,4,5,5,6], k = 4
```

**Output**

```text
4
```

---

## Constraints

- `1 <= k <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`