import { test } from 'node:test';
import assert from 'node:assert';
import { Tree } from "./binarySearchTree.js";

test("Tree buildTree method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5]);
    assert.strictEqual(testTree.root.value, 3);
})

test("Tree includes method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5]);
    assert.strictEqual(testTree.includes(1), true);
})

test("Tree insert method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5]);
    testTree.insert(7);
    assert.strictEqual(testTree.includes(7), true);
})

test("Tree deleteItem method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5]);
    testTree.delete(2);
    assert.strictEqual(testTree.includes(2), false);
})

test("Tree height method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
    assert.strictEqual(testTree.height(2), 1);
})

test("Tree depth method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
    assert.strictEqual(testTree.depth(1), 2);
})

test("Tree isBalanced method", () => {
    const testTree = new Tree([1, 2, 3, 4, 5, 6, 7]);
    assert.strictEqual(testTree.isBalanced(), true);
})

test("Tree rebalance method", () => {
        const tree = new Tree([1, 2, 3, 4, 5]);
        tree.insert(6);
        tree.insert(7);
        tree.insert(8);
        tree.insert(9);

        assert.strictEqual(tree.isBalanced(), false); 
        tree.rebalance();
        assert.strictEqual(tree.isBalanced(), true);
})