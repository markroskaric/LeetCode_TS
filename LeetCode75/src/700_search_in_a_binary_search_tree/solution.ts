import { TreeNode } from '../dataStruc'



function searchBST(root: TreeNode | null, val: number): TreeNode | null {
    let cur = root
    while (cur != null) {
        if (cur.val == val) {
            return cur
        } else if (val < cur.val) {
            cur = cur.left
        } else {
            cur = cur.right
        }
    }
    return null
};

const node1 = new TreeNode(1);
const node3 = new TreeNode(3);
const node7 = new TreeNode(7);
const node2 = new TreeNode(2, node1, node3);

const root = new TreeNode(4, node2, node7);

console.log(searchBST(root, 2))
