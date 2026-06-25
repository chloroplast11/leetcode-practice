# solution1: expand around center and check if odd or even
# solution2: dynamic programming, check if s[i:j+i] is palindromic by using dp[i][j]
# solution3: brute force, O(n^3)

# brute force, O(n^3)
# s == s[::-1]
def longestPalindrome(s: str) -> str:
    if len(s) < 2:
        return s;

    res = s[0]
    length = len(s)
    maxLength = 1

    for i in range(length):
        for j in range(i + 1, length):
            
            if j - i + 1 > maxLength and s[i:j+1] == s[i:j+1][::-1]:
                maxLength = j - i + 1
                res = s[i:j+1]
    
    return res


# expand around center and check if odd or even: time complexity O(n^2)
def longestPalindrome(s: str) -> str:
    length = len(s)
    if length < 2:
        return s

    i = 0
    res = s[0]

    def expandAroundCenter(left, right):
        while left >= 0 and right < length and s[left].lower() == s[right].lower():
            left -= 1
            right += 1
        return s[left+1:right]

    while i < length - 1:

        # even
        palindrome1 = expandAroundCenter(i, i+1)
        if len(palindrome1) > len(res):
            res = palindrome1
        
        # odd
        palindrome2 = expandAroundCenter(i, i)
        if len(palindrome2) > len(res):
            res = palindrome2

        i += 1
    
    return res


# dynamic programming, check if s[i:j+i] is palindromic by using dp[i][j]
# if i == j dp[i][j] is palindromic
# elif i == j + 1 and s[i] == s[j + 1]  dp[i][j] is palindromic
# else dp[i][j] = s[i] == s[j] and dp[i+1][j-1]
def longestPalindrome(s: str) -> str:
    length = len(s)
    dp = [[False] * length for _ in range(length)]
    res = '';
    
    for i in range(length - 1, -1, -1):
        for j in range(i, length):
            if i == j:
                dp[i][j] = True
                res = s[i:j+1] if j - i + 1 > len(res) else res
            elif j == i + 1 and s[i] == s[j]:
                dp[i][j] = True
                res = s[i:j+1] if j - i + 1 > len(res) else res
            elif i < length and j > 0 and s[i] == s[j] and dp[i+1][j-1]:
                dp[i][j] = True
                res = s[i:j+1] if j - i + 1 > len(res) else res
    
    return res



print(longestPalindrome('ccc'));

print(longestPalindrome('cbbd'));
print(longestPalindrome('babad'));