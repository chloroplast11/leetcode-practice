# 438. Find All Anagrams in a String

**Difficulty:** Medium

## Description

Given two strings `s` and `p`, return an array of all the starting indices of `p`'s anagrams in `s`.

You may return the answer in **any order**.

## Examples

### Example 1

**Input:**
```text
s = "cbaebabacd", p = "abc"
```

**Output:**
```text
[0,6]
```

**Explanation:**

- The substring starting at index `0` is `"cba"`, which is an anagram of `"abc"`.
- The substring starting at index `6` is `"bac"`, which is also an anagram of `"abc"`.

---

### Example 2

**Input:**
```text
s = "abab", p = "ab"
```

**Output:**
```text
[0,1,2]
```

**Explanation:**

- The substring starting at index `0` is `"ab"`, which is an anagram of `"ab"`.
- The substring starting at index `1` is `"ba"`, which is an anagram of `"ab"`.
- The substring starting at index `2` is `"ab"`, which is an anagram of `"ab"`.

## Constraints

- `1 <= s.length, p.length <= 3 × 10⁴`
- `s` and `p` consist of lowercase English letters.