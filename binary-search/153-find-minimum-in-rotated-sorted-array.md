# 153. Find Minimum in Rotated Sorted Array

**Medium**

## Problem

Suppose an array of length `n`, sorted in ascending order, is rotated between `1` and `n` times.

For example, the array:

```text
nums = [0,1,2,4,5,6,7]
```

might become:

```text
[4,5,6,7,0,1,2]
```

if it was rotated `4` times, or:

```text
[0,1,2,4,5,6,7]
```

if it was rotated `7` times.

> **Note:** Rotating an array one time means:

```text
[a[0], a[1], a[2], ..., a[n-1]]
```

becomes:

```text
[a[n-1], a[0], a[1], a[2], ..., a[n-2]]
```

Given the rotated sorted array `nums` containing **unique** elements, return the **minimum** element in the array.

You must write an algorithm that runs in **O(log n)** time.

---

## Examples

### Example 1

**Input**

```text
nums = [3,4,5,1,2]
```

**Output**

```text
1
```

**Explanation**

The original array was:

```text
[1,2,3,4,5]
```

and it was rotated `3` times.

---

### Example 2

**Input**

```text
nums = [4,5,6,7,0,1,2]
```

**Output**

```text
0
```

**Explanation**

The original array was:

```text
[0,1,2,4,5,6,7]
```

and it was rotated `4` times.

---

### Example 3

**Input**

```text
nums = [11,13,15,17]
```

**Output**

```text
11
```

**Explanation**

The original array was:

```text
[11,13,15,17]
```

and it was rotated `4` times.

---

## Constraints

- `n == nums.length`
- `1 <= n <= 5000`
- `-5000 <= nums[i] <= 5000`
- All integers in `nums` are unique.
- `nums` is sorted and rotated between `1` and `n` times.