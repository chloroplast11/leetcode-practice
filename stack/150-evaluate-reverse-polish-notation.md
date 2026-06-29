# 150. Evaluate Reverse Polish Notation

**Medium**

## Problem

You are given an array of strings `tokens` that represents an arithmetic expression in **Reverse Polish Notation (RPN)**.

Evaluate the expression and return an integer representing its value.

### Notes

- The valid operators are `+`, `-`, `*`, and `/`.
- Each operand may be an integer or another expression.
- Division between two integers always **truncates toward zero**.
- There will not be any division by zero.
- The input is guaranteed to be a valid Reverse Polish Notation expression.
- The answer and all intermediate calculations fit within a 32-bit signed integer.

---

## Example 1

**Input**

```text
tokens = ["2","1","+","3","*"]
```

**Output**

```text
9
```

**Explanation**

```text
((2 + 1) * 3) = 9
```

---

## Example 2

**Input**

```text
tokens = ["4","13","5","/","+"]
```

**Output**

```text
6
```

**Explanation**

```text
4 + (13 / 5) = 6
```

---

## Example 3

**Input**

```text
tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
```

**Output**

```text
22
```

**Explanation**

```text
((10 * (6 / ((9 + 3) * -11))) + 17) + 5
= ((10 * (6 / (12 * -11))) + 17) + 5
= ((10 * (6 / -132)) + 17) + 5
= ((10 * 0) + 17) + 5
= 17 + 5
= 22
```

---

## Constraints

- `1 <= tokens.length <= 10^4`
- `tokens[i]` is either:
  - an operator: `"+"`, `"-"`, `"*"`, or `"/"`, or
  - an integer in the range `[-200, 200]`