import { TreeNode } from '../dataStruc'

function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
    if (root == null) {
        return null
    } else if (key > root.val) {
        root.right = deleteNode(root.right, key);
    } else if (key < root.val) {
        root.left = deleteNode(root.left, key);
    } else {
        if (root.left == null && root.right == null) {
            return null;
        } else if (root.left == null) {
            return root.right;
        } else if (root.right == null) {
            return root.left
        } else {
            root.val = findMin(root.right)
            root.right = deleteNode(root.right, root.val)
        }
    }
    return root
};

function findMin(node: TreeNode | null): number {
    let minValue = node.val
    while (node != null) {
        if (node.val > minValue) {
            minValue = node.val
        }
        node = node.left
    }
    return minValue;
}


let root = new TreeNode(
    5,
    new TreeNode(
        3,
        new TreeNode(2),
        new TreeNode(4)
    ),
    new TreeNode(
        6,
        null,
        new TreeNode(7)
    )
);

console.log(deleteNode(root, 3))
