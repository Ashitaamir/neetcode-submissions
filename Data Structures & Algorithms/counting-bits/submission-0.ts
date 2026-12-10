class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        const output: number[] = []
        for(let i = 0; i <= n; i++){
            const binary = i.toString(2)
            let count = 0
            for (const ch of binary){
                if(ch === '1'){
                    count++
                }
            }
            output.push(count)
        }
        return output

    }
    
}
