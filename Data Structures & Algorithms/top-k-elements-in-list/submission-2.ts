class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>()
        for(let i = 0; i < nums.length; i++){
            map.set(nums[i], (map.get(nums[i]) ?? 0)+1)
        }
        const pairs = Array.from(map.entries())
        pairs.sort((a, b) => b[1] - a[1])
        
        const result : number[] = []
        for(let j = 0; j < k; j++){
            result.push(pairs[j][0])
        }
        return result


        
    }
}
