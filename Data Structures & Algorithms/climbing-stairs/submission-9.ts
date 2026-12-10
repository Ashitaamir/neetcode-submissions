class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        const memo = new Map<number, number>()
        function ways(step : number) : number{
            if(step === n){
                return 1
            }
            if(step > n){
                return 0
            }
            if(memo.has(step)){
               return memo.get(step)
            }
            const result = ways(step + 1) + ways( step + 2)
            memo.set(step, result)
            return result
            
            
            
        }
        return ways(0)
    }
}
