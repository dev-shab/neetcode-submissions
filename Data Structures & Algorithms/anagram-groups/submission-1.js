class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const a = "a".charCodeAt(0);
        const myMap = new Map();
        for(const str of strs) {
            const keyArr = new Array(26).fill(0);
            for(const char of str) {
                keyArr[char.charCodeAt(0) - a]++;
            }
            const key = keyArr.join("#");
            if(myMap.has(key)) {
                myMap.get(key).push(str);
            } else {
                myMap.set(key, [str]);
            }
        }
        return [...myMap.values()]
    }
}
