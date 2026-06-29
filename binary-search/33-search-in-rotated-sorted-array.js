// For the rotated sorted array, 
// at least one half is always sorted, 
// use binary search to determine which half to search next.

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 * 
 * time complexity: O(log n)
 * space complexity: O(1)
 * 
 */
var search = function(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
        // right shift by one bit
        const m = (l + r) >> 1;
        if (nums[m] === target) return m;
        if (nums[l] <= nums[m]) {
            // 左半段有序
            if (nums[l] <= target && target < nums[m]) r = m - 1;
            else l = m + 1;
        } else {
            // 右半段有序
            if (nums[m] < target && target <= nums[r]) l = m + 1;
            else r = m - 1;
        }
    }
    return -1;
};


/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 * 
 * time complexity: O(n)
 * space complexity: O(1)
 * search2 Don’t need to visit/check every element, otherwise the time complexity would be O(n).
 * we should take advantage of the sorted array
 * 
 */
var search2 = function(nums, target) {
    if(nums.length === 1){
        return nums[0] === target ? 0 : -1;
    }

    let i = 1;
    let j = 0;
    while(nums[i] >= nums[i-1]){
        i++
    }

    let mid = i;

    if(nums[mid] == target){
        return mid;
    }else if(target >= nums[0]){
        i = 0;
        j = mid - 1;
    }else{
        i = mid;
        j = nums.length - 1;
    }

    while(j >= i){
        if(i === j && nums[i] !== target){
            return -1;
        }

        let middle = Math.floor((j + i) / 2);
        if(nums[middle] == target){
            return middle;
        }else if(nums[middle] > target){
            j = middle
        }else{
            i =  i === middle ? i + 1 : middle;
        }
    }

    return -1;
};

console.log(search([1], 3))