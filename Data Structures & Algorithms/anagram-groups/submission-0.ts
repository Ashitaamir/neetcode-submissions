class Solution {
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>()           
        for (const x of strs) {                           
            const key = x.split('').sort().join('')
            if (!map.has(key)) {
                map.set(key, [x])
            } else {
                map.get(key)!.push(x)
            }
        }
        return Array.from(map.values())
    }
}                                                          