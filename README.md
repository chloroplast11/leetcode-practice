# LeetCode Interview Preparation Plan (Easy + Medium)

> Goal: Cover all high-frequency data structures and algorithms used in interviews, focusing on classic problems. High-frequency topics include up to 5 problems, while low-frequency ones include fewer.
> Difficulty: Easy / Medium only (mainstream for interviews), intentionally excluding Hard problems.
> Problem numbers refer to LeetCode IDs for easy search.

---

## 1. Arrays / Two Pointers (High Frequency · 5 problems)

| ID  | Problem                         | Difficulty | Key Idea                                  |
| --- | ------------------------------- | ---------- | ----------------------------------------- |
| 1   | Two Sum                         | Easy       | Hash map basics / classic starter problem |
| 121 | Best Time to Buy and Sell Stock | Easy       | One pass with minimum tracking            |
| 11  | Container With Most Water       | Medium     | Two pointers from both ends               |
| 15  | 3Sum                            | Medium     | Sorting + two pointers + deduplication    |
| 238 | Product of Array Except Self    | Medium     | Prefix/suffix technique, no division      |

---

## 2. Strings (Medium-High Frequency · 4 problems)

| ID  | Problem                       | Difficulty | Key Idea                            |
| --- | ----------------------------- | ---------- | ----------------------------------- |
| 242 | Valid Anagram                 | Easy       | Frequency count / sorting           |
| 125 | Valid Palindrome              | Easy       | Two pointers + filtering characters |
| 49  | Group Anagrams                | Medium     | Hash key design                     |
| 5   | Longest Palindromic Substring | Medium     | Center expansion (or DP)            |

---

## 3. Hash Table (High Frequency · 3 problems)

| ID  | Problem                      | Difficulty | Key Idea                 |
| --- | ---------------------------- | ---------- | ------------------------ |
| 217 | Contains Duplicate           | Easy       | Set basics               |
| 128 | Longest Consecutive Sequence | Medium     | O(n) using set expansion |
| 36  | Valid Sudoku                 | Medium     | Multiple hash structures |

---

## 4. Sliding Window (High Frequency · 3 problems)

| ID  | Problem                                        | Difficulty | Key Idea                                 |
| --- | ---------------------------------------------- | ---------- | ---------------------------------------- |
| 3   | Longest Substring Without Repeating Characters | Medium     | Variable-size window + hash map          |
| 209 | Minimum Size Subarray Sum                      | Medium     | Sliding window for minimum length        |
| 438 | Find All Anagrams in a String                  | Medium     | Fixed-size window + frequency comparison |

---

## 5. Binary Search (High Frequency · 4 problems)

| ID  | Problem                              | Difficulty | Key Idea                 |
| --- | ------------------------------------ | ---------- | ------------------------ |
| 704 | Binary Search                        | Easy       | Basic template           |
| 35  | Search Insert Position               | Easy       | Boundary handling        |
| 33  | Search in Rotated Sorted Array       | Medium     | Modified binary search   |
| 153 | Find Minimum in Rotated Sorted Array | Medium     | Rotation pivot detection |

---

## 6. Linked List (High Frequency · 5 problems)

| ID  | Problem                  | Difficulty | Key Idea                                   |
| --- | ------------------------ | ---------- | ------------------------------------------ |
| 206 | Reverse Linked List      | Easy       | Must-know template (iterative + recursive) |
| 21  | Merge Two Sorted Lists   | Easy       | Dummy node technique                       |
| 141 | Linked List Cycle        | Easy       | Fast & slow pointers                       |
| 19  | Remove Nth Node From End | Medium     | Two pointers with gap                      |
| 2   | Add Two Numbers          | Medium     | Carry handling                             |

---

## 7. Stack / Monotonic Stack (High Frequency · 4 problems)

| ID  | Problem                          | Difficulty | Key Idea               |
| --- | -------------------------------- | ---------- | ---------------------- |
| 20  | Valid Parentheses                | Easy       | Classic stack usage    |
| 155 | Min Stack                        | Medium     | Auxiliary stack design |
| 150 | Evaluate Reverse Polish Notation | Medium     | Stack-based evaluation |
| 739 | Daily Temperatures               | Medium     | Monotonic stack        |

---

## 8. Queue (Low Frequency · 2 problems)

| ID  | Problem                      | Difficulty | Key Idea                |
| --- | ---------------------------- | ---------- | ----------------------- |
| 232 | Implement Queue Using Stacks | Easy       | Two-stack amortization  |
| 622 | Design Circular Queue        | Medium     | Circular array pointers |

---

## 9. Heap / Priority Queue (Medium Frequency · 3 problems)

| ID  | Problem                         | Difficulty | Key Idea                  |
| --- | ------------------------------- | ---------- | ------------------------- |
| 215 | Kth Largest Element in an Array | Medium     | Top-K heap / quickselect  |
| 347 | Top K Frequent Elements         | Medium     | Hash + heap / bucket sort |
| 973 | K Closest Points to Origin      | Medium     | Custom heap comparator    |

---

## 10. Trees / Binary Trees (Very High Frequency · 5 problems)

| ID  | Problem                                 | Difficulty | Key Idea                   |
| --- | --------------------------------------- | ---------- | -------------------------- |
| 104 | Maximum Depth of Binary Tree            | Easy       | Recursion basics           |
| 226 | Invert Binary Tree                      | Easy       | Classic recursion          |
| 102 | Binary Tree Level Order Traversal       | Medium     | BFS template               |
| 98  | Validate Binary Search Tree             | Medium     | Inorder traversal / bounds |
| 236 | Lowest Common Ancestor of a Binary Tree | Medium     | Postorder recursion        |

---

## 11. Graph / BFS / DFS / Topological Sort (High Frequency · 5 problems)

| ID  | Problem            | Difficulty | Key Idea                           |
| --- | ------------------ | ---------- | ---------------------------------- |
| 200 | Number of Islands  | Medium     | Grid DFS/BFS                       |
| 695 | Max Area of Island | Medium     | DFS with return value              |
| 994 | Rotting Oranges    | Medium     | Multi-source BFS                   |
| 207 | Course Schedule    | Medium     | Topological sort / cycle detection |
| 133 | Clone Graph        | Medium     | DFS/BFS + hashmap                  |

---

## 12. Backtracking (High Frequency · 5 problems)

| ID | Problem              | Difficulty | Key Idea                |
| -- | -------------------- | ---------- | ----------------------- |
| 78 | Subsets              | Medium     | Basic backtracking      |
| 46 | Permutations         | Medium     | Used-array tracking     |
| 39 | Combination Sum      | Medium     | Reuse allowed + pruning |
| 22 | Generate Parentheses | Medium     | Pruning invalid paths   |
| 79 | Word Search          | Medium     | Grid backtracking       |

---

## 13. Dynamic Programming (Very High Frequency · 5 problems)

| ID   | Problem                        | Difficulty | Key Idea                        |
| ---- | ------------------------------ | ---------- | ------------------------------- |
| 70   | Climbing Stairs                | Easy       | Fibonacci-style DP              |
| 198  | House Robber                   | Medium     | Linear DP decision states       |
| 322  | Coin Change                    | Medium     | Unbounded knapsack              |
| 300  | Longest Increasing Subsequence | Medium     | DP + binary search optimization |
| 1143 | Longest Common Subsequence     | Medium     | 2D DP template                  |

---

## 14. Greedy (Medium Frequency · 3 problems)

| ID  | Problem          | Difficulty | Key Idea                 |
| --- | ---------------- | ---------- | ------------------------ |
| 53  | Maximum Subarray | Medium     | Kadane’s algorithm       |
| 55  | Jump Game        | Medium     | Track farthest reachable |
| 763 | Partition Labels | Medium     | Interval greedy          |

---

## 15. Interval Problems (Medium Frequency · 2 problems)

| ID | Problem         | Difficulty | Key Idea                     |
| -- | --------------- | ---------- | ---------------------------- |
| 56 | Merge Intervals | Medium     | Sort + merge                 |
| 57 | Insert Interval | Medium     | Case-based interval handling |

---

## 16. Prefix Sum (Medium Frequency · 2 problems)

| ID  | Problem                     | Difficulty | Key Idea              |
| --- | --------------------------- | ---------- | --------------------- |
| 303 | Range Sum Query - Immutable | Easy       | Basic prefix sum      |
| 560 | Subarray Sum Equals K       | Medium     | Prefix sum + hash map |

---

## 17. Bit Manipulation (Medium Frequency · 3 problems)

| ID  | Problem          | Difficulty | Key Idea          |
| --- | ---------------- | ---------- | ----------------- |
| 136 | Single Number    | Easy       | XOR property      |
| 191 | Number of 1 Bits | Easy       | n & (n - 1) trick |
| 338 | Counting Bits    | Easy       | DP + bit tricks   |

---

## 18. Sorting (Low Frequency but important to know · 2 problems)

| ID  | Problem       | Difficulty | Key Idea                            |
| --- | ------------- | ---------- | ----------------------------------- |
| 912 | Sort an Array | Medium     | Quick sort / merge sort / heap sort |
| 75  | Sort Colors   | Medium     | Dutch national flag problem         |

---

## 19. Trie (Low Frequency · 2 problems)

| ID  | Problem                     | Difficulty | Key Idea            |
| --- | --------------------------- | ---------- | ------------------- |
| 208 | Implement Trie              | Medium     | Prefix tree         |
| 211 | Design Add and Search Words | Medium     | Trie + wildcard DFS |

---

## 20. Union Find (Low Frequency · 2 problems)

| ID   | Problem                      | Difficulty | Key Idea             |
| ---- | ---------------------------- | ---------- | -------------------- |
| 1971 | Find if Path Exists in Graph | Easy       | Basic union-find     |
| 547  | Number of Provinces          | Medium     | Connected components |

---

## 8-Week Study Plan

Each week: ~8–9 problems. First build templates, then review weak areas in the second round.

* **Week 1 (Linear Basics):** Arrays/Two Pointers (5) + Strings (4)
* **Week 2 (Hash & Sliding Window):** Hash Table (3) + Sliding Window (3) + Prefix Sum (2)
* **Week 3 (Linked List & Stack):** Linked List (5) + Stack (4)
* **Week 4 (Search & Heap):** Binary Search (4) + Queue (2) + Heap (3)
* **Week 5 (Trees):** Tree problems (5) + review previous mistakes
* **Week 6 (Graph & Backtracking):** Graph/DFS/BFS (5) + Backtracking (5)
* **Week 7 (DP & Greedy):** DP (5) + Greedy (3) + Intervals (2)
* **Week 8 (Advanced Topics):** Bit Manipulation (3) + Sorting (2) + Trie (2) + Union Find (2)

> Total: ~70 problems. Weeks 1–4 build fundamentals; Weeks 5–8 cover the most frequently tested areas (trees, graphs, DP). These later weeks are especially good for practicing verbal explanations in English.

---

## Tips for Practice

1. For each topic, start with Easy problems to build a template, then move to Medium.
2. If stuck for more than 25–30 minutes, check the solution, understand it, and rewrite it immediately from memory.
3. For each problem, record:

   * Time/space complexity of the optimal solution
   * Core technique used
   * Mistakes you made
4. At the end of each week, write a “one-sentence solution summary” for each problem and try to recall it without looking.
5. In later stages, practice explaining your approach out loud (in English) — this helps both coding interviews and spoken fluency.