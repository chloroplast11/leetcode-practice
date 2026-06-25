from typing import List


# sliding window todo: use forloop for right index
def minSubArrayLen(target: int, nums: List[int]) -> int:

    left = 0
    right = 0
    res = float("inf");
    sum = nums[left]

    while right >= left and right < len(nums):
        if right == left and nums[left] > target:
            return 1
        
        if sum < target:
            right += 1
            if right < len(nums):
                sum += nums[right]
        else: 
            res = min(res, right - left + 1)
            sum -= nums[left]
            left += 1
    
    return res if res != float("inf") else 0


# brute force
def minSubArrayLen2(target: int, nums: List[int]) -> int:

    if len(nums) == 1:
        return 1 if nums[0] > target else 0
    
    minLen = len(nums) + 1
    
    for i in range(len(nums)):
        j = i + 1
        sum = nums[i]

        if nums[i] >= target:
            minLen = 1

        end = min(len(nums), minLen + i);

        
        while j < end:
            sum += nums[j]
            if sum >= target:
                minLen = min(j - i + 1, minLen)
            j += 1

    if minLen == len(nums) + 1:
        return 0
    
    return minLen
            


print(minSubArrayLen(7, [2,3,1,2,4,3]))
print(minSubArrayLen(7, [1,1,1,1,1,1]))