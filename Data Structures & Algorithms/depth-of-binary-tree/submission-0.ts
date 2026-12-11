/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root: TreeNode | null): number {
        let best = 0
        function walk(node : TreeNode | null, depth : number){
            if(node === null){
                return 0
            }
            best = Math.max(best, depth)
            walk(node.left, depth + 1)
            walk(node.right, depth + 1)
        }
        walk(root, 1)
        return best

        

    }

}
