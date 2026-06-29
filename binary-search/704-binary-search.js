/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let i = 0;
    let j = nums.length - 1;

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

console.log(search([-1,0,3,5,9,12], 2));