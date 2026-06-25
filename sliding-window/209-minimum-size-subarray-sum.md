# 209. Minimum Size Subarray Sum

**Difficulty:** Medium

## Description

Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a subarray whose sum is greater than or equal to `target`.

If there is no such subarray, return `0` instead.

## Examples

### Example 1

**Input:**
```text
target = 7, nums = [2,3,1,2,4,3]
```

**Output:**
```text
2
```

**Explanation:**

The subarray `[4,3]` has the minimal length that satisfies the condition.

---

### Example 2

**Input:**
```text
target = 4, nums = [1,4,4]
```

**Output:**
```text
1
```

---

### Example 3

**Input:**
```text
target = 11, nums = [1,1,1,1,1,1,1,1]
```

**Output:**
```text
0
```

## Constraints

- `1 <= target <= 10⁹`
- `1 <= nums.length <= 10⁵`
- `1 <= nums[i] <= 10⁴`

## Follow-up

If you have figured out the `O(n)` solution, try coding another solution with a time complexity of `O(n log n)`.