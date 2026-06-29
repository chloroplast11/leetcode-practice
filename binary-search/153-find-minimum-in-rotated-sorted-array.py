from typing import List


def findMin(nums: List[int]) -> int:
    l = 0
    r = len(nums) - 1
    minNum = nums[0]

    while r >= l:
        minNum = min(nums[l], nums[r])

        if r == l:
            return minNum

        mid = (l + r) // 2
        if nums[mid] < minNum:
            # right half is sorted
            r = mid
        
        else: 
            # left half is sorted
            if nums[r] < nums[l]:
                l = mid + 1
            else:
                r = mid - 1

    return minNum


print(findMin([11,13,15,17]))