import { TreeNode } from '../dataStruc'


const root: TreeNode = new TreeNode(
    1,
    new TreeNode(
        7,
        new TreeNode(7),
        new TreeNode(-8)
    ),
    new TreeNode(0)
);

console.log(maxLevelSum(root))

function maxLevelSum(root: TreeNode | null): number {
    let lvl = 0;
    let max_sum_so_far = -Infinity;
    let min_lvl_so_far = 0;
    let q: TreeNode[] = [root];
    while (q.length > 0) {
        lvl++;
        let currSum = 0;
        let n = q.length;
        while (n > 0) {
            let node = q[0];
            q.shift();
            currSum += node.val;
            if (node.left != null) {
                q.push(node.left);
            }
            if (node.right != null) {
                q.push(node.right);
            }
            n--;
        }
        if (currSum > max_sum_so_far) {
            max_sum_so_far = currSum;
            min_lvl_so_far = lvl
        }
    }
    return min_lvl_so_far;
};
