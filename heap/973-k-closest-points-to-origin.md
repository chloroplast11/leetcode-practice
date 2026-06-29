# 973. K Closest Points to Origin

**Medium**

## Problem

Given an array of points, where `points[i] = [xi, yi]` represents a point on the **X-Y plane**, and an integer `k`, return the `k` closest points to the origin `(0, 0)`.

The distance between two points on the X-Y plane is the **Euclidean distance**:

```text
√((x1 - x2)^2 + (y1 - y2)^2)
```

You may return the answer in **any order**.

It is guaranteed that the answer is unique (except for the order of the returned points).

---

## Example 1

**Input**

```text
points = [[1,3],[-2,2]], k = 1
```

**Output**

```text
[[-2,2]]
```

**Explanation**

```text
Distance((1, 3), (0, 0)) = √10
Distance((-2, 2), (0, 0)) = √8

Since √8 < √10, (-2, 2) is closer to the origin.

Therefore, the answer is [[-2,2]].
```

---

## Example 2

**Input**

```text
points = [[3,3],[5,-1],[-2,4]], k = 2
```

**Output**

```text
[[3,3],[-2,4]]
```

**Explanation**

```text
The answer [[-2,4],[3,3]] would also be accepted.
```

---

## Constraints

- `1 <= k <= points.length <= 10^4`
- `-10^4 <= xi, yi <= 10^4`