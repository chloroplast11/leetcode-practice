// ithElement = prefix[i] * suffix[i]
// how to meet the demand of O(1) extra space.


var productExceptSelf = function(nums) {
    const length = nums.length;
    const prefix = Array(length);
    const suffix = Array(length);
    let i = 1;

    suffix[length - 1] = 1;
    prefix[0] = 1;


    while( i < length ){
        prefix[i] = prefix[i - 1] * nums[i - 1];

        let j = length - 1 - i;

        suffix[j] = suffix[j + 1] * nums[j + 1]; 

        i++;
    }

    return prefix.map((v, index) => v * suffix[index]);
};

console.log(productExceptSelf([-1,1,0,-3,3]));


