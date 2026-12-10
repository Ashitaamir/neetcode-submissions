class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let best = 0
        for( let i = 0; i < prices.length; i++){
            let bought = prices[i]
            for(let j = i + 1; j < prices.length; j++){
                let sold = prices[j]
                const profit = sold - bought
                best = Math.max(profit, best)
            }
        }
        return best
    }
}
