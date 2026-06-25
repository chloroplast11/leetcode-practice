# ### Input

# ```text
# nums = [-1,0,1,2,-1,-4]
# ```

# ### Output

# ```text
# [[-1,-1,2],[-1,0,1]]
# ```

# principles:
# 1. guarrantee the order of the triplet, so we can avoid [-1, 0, 1] and [0, -1, 1] being treated as different triplets
# 2. guarrantee every triplet in result is unique

# key points:
# 1. avoid repeatation
# 2. Sort the array firstly


# brute force: O(n^3)
def threeSum(nums):
    res = set()
    sorted_nums = sorted(nums)
    for i in range(len(sorted_nums)):
        for j in range(i+1, len(sorted_nums)):
            for k in range(j+1, len(sorted_nums)):
                if sorted_nums[i] + sorted_nums[j] + sorted_nums[k] == 0:
                    triplet = [sorted_nums[i], sorted_nums[j], sorted_nums[k]];
                    res.add(tuple(triplet));
    return [list(triplet) for triplet in res]

# sort + two sums
# Fix one element at a time; the remaining problem becomes a two-sum problem
# Two-pointer approach is more efficient since the array is sorted
def threeSum(nums):
    res = []
    sorted_nums = sorted(nums)
    n = len(sorted_nums)
    for i in range(n - 2):
        # avoid repeatation
        if i > 0 and sorted_nums[i] == sorted_nums[i - 1]:
            continue
        
        target_sum = -sorted_nums[i]
        complement_map = {}
        last_complement = None 

        for j in range(i + 1, n):
            complement = target_sum - sorted_nums[j]
            
            # avoid repeatation
            if last_complement == complement:
                complement_map[sorted_nums[j]] = j
                continue

            if complement in complement_map:
                triplet = [sorted_nums[i], complement, sorted_nums[j]]
                res.append(triplet)
                last_complement = complement

            complement_map[sorted_nums[j]] = j

    return res

# sort + two-pointer
def threeSum(nums):
    res = []
    sorted_nums = sorted(nums)
    n = len(sorted_nums)

    for i in range(n - 2):
        
        if i > 0 and sorted_nums[i] == sorted_nums[i - 1]:
            continue

        # 优化：如果最小的三个数都大于0，不可能有和为0
        if sorted_nums[i] > 0:
            break

        left = i + 1
        right = n - 1

        while right > left:
            sum = sorted_nums[i] + sorted_nums[left] + sorted_nums[right]

            if sum == 0:
                res.append([sorted_nums[i], sorted_nums[left], sorted_nums[right]])
                
                while left < right and sorted_nums[left] == sorted_nums[left + 1]:
                    left += 1
                while left < right and sorted_nums[right] == sorted_nums[right - 1]:
                    right -= 1

                left += 1
                right -= 1

            elif sum > 0:
                right -= 1
            else:
                left += 1
    
    return res
            

print(threeSum([-1,0,1,2,-1,-4]))
print(threeSum([0, 0, 0, 0]))