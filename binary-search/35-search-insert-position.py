from typing import List


def searchInsert(nums: List[int], target: int) -> int:
    i = 0
    j = len(nums) - 1

    while j >= i:
        if i == j and nums[i] != target:
            return i if nums[i] > target else i + 1

        # floor the result of divison
        middle = (j + i) // 2

        if nums[middle] == target:
            return middle
        elif nums[middle] > target:
            j = middle
        else:
            i = middle if i != middle else i+1


print(searchInsert([1,3,5,6], 7))