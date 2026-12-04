class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map();
        for(let i = 0; i < nums.length; i++) {
            const num = nums[i];
            const remaining = target - num;
            if(seen.has(remaining)) return [seen.get(remaining), i];
            else seen.set(num, i);
        }
    }
}
