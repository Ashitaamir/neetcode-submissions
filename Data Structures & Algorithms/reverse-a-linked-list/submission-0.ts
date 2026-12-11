/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        let cur : ListNode | null = head;
        let prev : ListNode | null = null

        while(cur !== null){
            const next : ListNode | null = cur.next
            cur.next = prev
            prev = cur
            cur = next
        }
        return prev 
    }
}
