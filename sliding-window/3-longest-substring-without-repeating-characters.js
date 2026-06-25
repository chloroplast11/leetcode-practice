// **Input:**
// ```text
// s = "abcabcbb"
// ```

// **Output:**
// ```text
// 3
// ```

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let maxLength = 0;
    let i = 0;
    let j = 0;
    let currStr = '';
    
    while( j < s.length ){
        const index = currStr.indexOf(s[j]);
        if(index === -1){
            currStr += s[j];
            maxLength = Math.max(currStr.length, maxLength);
        }else{
            i += index + 1;
            currStr = s.slice(i, j + 1);
        }
        j++;
    }

    return maxLength;

};

console.log(lengthOfLongestSubstring("bbtablud"))
console.log(lengthOfLongestSubstring("pwwkew"));