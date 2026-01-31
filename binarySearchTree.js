const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

class Node {
    constructor(value, left = null, right = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

export class Tree {
    constructor(arr) {
      const sorted = [...new Set(arr)].sort((a, b) => a - b);
      this.root = this.buildTree(sorted, 0, sorted.length - 1);
    }

    buildTree(arr, start, end) {
      if (start > end) return null;

      let mid = start + Math.floor((end - start) / 2);
      let root = new Node(arr[mid]);

      root.left = this.buildTree(arr, start, mid - 1);
      root.right = this.buildTree(arr, mid + 1, end);

      return root;
    }

    includes(value, node = this.root) {
      if (node === null) return false;
      if (node.value === value) return true;

      if (value < node.value) {
        return this.includes(value, node.left);
      } else {
        return this.includes(value, node.right);
      }
    }

    insert(value, node = this.root) {
      if (this.root === null) { 
        this.root = new Node(value);
        return;
      }

      if (this.includes(value)) {
        return;
      }

      if (value < node.value) {
        if (node.left === null) {
          node.left = new Node(value);
          return
        } else {
          return this.insert(value, node.left);
        }
      } else if (value > node.value) {
        if (node.right === null) {
          node.right = new Node(value);
          return
        } else {
          return this.insert(value, node.right);
        }
      }
    }

    delete(value) {
      this.root = this.deleteItem(value, this.root);
    }

    deleteItem(value, node = this.root) {
      if (!this.includes(value)) {
        return null;
      }

      if (node === null) {
        return null;
      }

      if (value === node.value) {
        if (node.left === null && node.right === null) {
          return null;
        }

        if (node.left === null) {
          return node.right;
        }

        if (node.right === null) {
          return node.left;
        }

        let minRight = node.right;
        while (minRight.left !== null) {
          minRight = minRight.left;
        }

        node.value = minRight.value;

        node.right = this.deleteItem(minRight.value, node.right);
        return node;
      }

      if (value < node.value) {
        node.left = this.deleteItem(value, node.left);
      } else {
        node.right = this.deleteItem(value, node.right);
      }

      return node;
  }

  levelOrderForEach(callback) {
    if (!callback) {
      throw new Error("Callback is required!");
    }

    if (this.root === null) {
      return;
    }

    const queue = [this.root];

    while (queue.length > 0) {
      const current = queue.shift();

      callback(current.value);

      if (current.left !== null) {
        queue.push(current.left);
      } 
      if (current.right !== null) {
        queue.push(current.right);
      }
    }
  }

  inOrderForEach(callback, node = this.root) {
    if (!callback) {
      throw new Error("Callback is required");
    }

    if (node === null) {
      return;
    }

    this.inOrderForEach(callback, node.left);
    callback(node.value);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (!callback) {
        throw new Error("Callback is required");
    }

    if (node === null) {
        return;
    }

    callback(node.value);                         
    this.preOrderForEach(callback, node.left);   
    this.preOrderForEach(callback, node.right); 
  }

  postOrderForEach(callback, node = this.root) {
    if (!callback) {
        throw new Error("Callback is required");
    }

    if (node === null) {
        return;
    }

    this.postOrderForEach(callback, node.left); 
    this.postOrderForEach(callback, node.right);  
    callback(node.value);                          
  }

  height(value) {
    const node = this.findNode(value);

    if (node === null) {
      return undefined;
    }

    return this.getHeight(node);
  }

  findNode(value, node = this.root) {
    if (node === null) {
      return null;
    }

    if (value === node.value) {
      return node;
    }

    if (value < node.value) {
      return this.findNode(value, node.left);
    } else {
      return this.findNode(value, node.right);
    }
  }

  getHeight(node) {
    if (node === null) {
      return -1;
    }

    const leftHeight = this.getHeight(node.left);
    const rightHeight = this.getHeight(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  depth(value, node = this.root, currentDepth = 0) {
    if (node === null) {
      return undefined;
    }

    if (value === node.value) {
      return currentDepth;
    }

    if (value < node.value) {
      return this.depth(value, node.left, currentDepth + 1);
    } else {
      return this.depth(value, node.right, currentDepth + 1);
    }
  }

  isBalanced(node = this.root) {
    if (node === null) {
      return true;
    }

    const leftHeight = this.getHeight(node.left);
    const rightHeight = this.getHeight(node.right);

    const heightDiff = Math.abs(leftHeight - rightHeight);

    if (heightDiff > 1) {
      return false;
    }

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  rebalance() {
    const values = []
    this.inOrderForEach((value) => {
      values.push(value);
    })

    this.root = this.buildTree(values, 0, values.length - 1);
  }
}

