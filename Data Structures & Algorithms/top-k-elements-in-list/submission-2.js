class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const counts = new Array(nums.length);
        const freq = new Map();
        for (const num of nums) {
            freq.set(num, (freq.get(num) ?? 0) + 1);
        }


        for (const key of freq.keys()) {
            if(Array.isArray(counts[freq.get(key) - 1])) counts[freq.get(key) - 1].push(key);
            else counts[freq.get(key) - 1] = [key];
        }

        const result = [];

        for (let i = counts.length - 1; i >= 0; i--) {
            if(Array.isArray(counts[i])) {
                for (let j = 0; j < counts[i].length; j++) {
                    if (result.length < k) {
                        result.push(counts[i][j]);
                    }
                }
            }
        }

        return result;
    }
}
