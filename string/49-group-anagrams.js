/**
 * @param {string[]} strs
 * @return {string[][]}
 *  Original: O(k·n·log n) — sorting each string of length n
 *  Optimized: O(k·n) — counting character frequencies instead
 */
var groupAnagrams = function(strs) {
    const map = {};

    for(let i = 0; i < strs.length; i++){
        const key = strs[i].split('').sort().join('');
        if(!map[key]){
            map[key] = [];   
        }
        map[key].push(strs[i]);
    }

    return Object.values(map);
};


var groupAnagrams = function(strs) {
    const map = {};

    for(let i = 0; i < strs.length; i++){
        // Use character count as key instead of sorting
        const count = new Array(26).fill(0);
        for(let j = 0; j < strs[i].length; j++){
            count[strs[i].charCodeAt(j) - 'a'.charCodeAt(0)]++;
        }
        const key = count.join(',');
        
        if(!map[key]){
            map[key] = [];   
        }
        map[key].push(strs[i]);
    }

    return Object.values(map);
};

console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]))