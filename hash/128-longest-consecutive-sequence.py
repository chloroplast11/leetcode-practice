# **Input**
# ```text
# nums = [100,4,200,1,3,2]
# ```

# **Output**
# ```text
# 4
# ```

# convert array to a set for O(1) lookups.
# turn array into a set; Use the set for fast lookups.

from typing import List


def longestConsecutive(nums: List[int]) -> int:
    if len(nums) == 0:
        return 0

    mySet = set(nums)
    maxLength = 0

    while len(mySet) > 0:
        currNum = mySet.pop()
        lowerNum = currNum
        higherNum = currNum

        while lowerNum - 1 in mySet:
            lowerNum -= 1
            mySet.remove(lowerNum)

        while higherNum + 1 in mySet:
            higherNum += 1
            mySet.remove(higherNum)

        maxLength = max(higherNum - lowerNum + 1,maxLength)

    return maxLength
        
        
print(longestConsecutive([100,4,200,1,3,2]))
print(longestConsecutive([0,3,7,2,5,8,4,6,0,1]))
