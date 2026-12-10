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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        function invert(node : TreeNode | null): TreeNode | null{
            if(node === null){
                return null
            }
            const temp = node.left
            node.left = node.right
            node.right = temp

            invert(node.right)
            invert(node.left)
            return node
        }
        return invert(root)
        
    }
    
}
