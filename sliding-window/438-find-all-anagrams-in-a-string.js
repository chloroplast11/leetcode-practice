/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 * 
 * 1. sliding window + sort: 
 *         time complexity: O(n) * O(nklogk) = O(n^2logn)
 *         space complexity: O(1)
 * 2. sliding window + calculate character frequency
 *         time complexity: O(n)
 *         space complexit: O(1)
 * 
 */
var findAnagrams = function(s, p) {
    const res = [];
    let pArray = new Array(26).fill(0);
    let charCodeA = 'a'.charCodeAt(0);
    for(let i = 0; i < p.length; i++){
        pArray[p[i].charCodeAt(0) - charCodeA] += 1;
    }

    let j = p.length - 1;
    let sArray = new Array(26).fill(0);
    for(let i = 0; i <= s.length - p.length; i++){
        // initial sArray
        if(i === 0){
            for(let a = 0; a <= j; a++){
                sArray[s[a].charCodeAt(0) - charCodeA] += 1;
            }
        }else{
            sArray[s[j].charCodeAt(0) - charCodeA] += 1;
            sArray[s[i-1].charCodeAt(0)- charCodeA] -= 1;
        }

        if(sArray.toString() === pArray.toString()){
            res.push(i);
        }

        j++;
    }

    return res;
};

/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 *
 * sliding window + single diff counter:
 *         time complexity: O(n)  —— 真正的 O(n),没有每步 O(26) 的数组比较
 *         space complexity: O(1)
 *
 * 思路:用一个 count 数组同时记录两边的差异(p 减、s 加),
 * 再维护 diff = "count 中非零位置的个数"。窗口滑动时只需要
 * O(1) 更新进出的两个字符,diff === 0 即为 anagram。
 */
var findAnagrams2 = function(s, p) {
    const res = [];
    const n = s.length, m = p.length;
    if (n < m) return res;

    const count = new Array(26).fill(0);
    const A = 97;

    for (let i = 0; i < m; i++) {
        count[p.charCodeAt(i) - A]--;
        count[s.charCodeAt(i) - A]++;
    }

    let diff = 0;
    for (let i = 0; i < 26; i++) {
        if (count[i] !== 0) diff++;
    }
    if (diff === 0) res.push(0);

    for (let i = m; i < n; i++) {
        const add = s.charCodeAt(i) - A;
        const remove = s.charCodeAt(i - m) - A;

        if (count[add] === 0) diff++;
        count[add]++;
        if (count[add] === 0) diff--;

        if (count[remove] === 0) diff++;
        count[remove]--;
        if (count[remove] === 0) diff--;

        if (diff === 0) res.push(i - m + 1);
    }

    return res;
};

console.log(findAnagrams('cbaebabacd', 'cba'))