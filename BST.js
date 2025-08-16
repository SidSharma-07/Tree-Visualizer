// A node in the BST
class Node {
  constructor(value) {
    this.name = value;
    this.children = [];
    this.attributes = {}; // Used for styling nodes in react-d3-tree
  }
}

// The Binary Search Tree itself
export class BST {
  constructor() {
    this.root = null;
  }

  // Converts our tree structure to one that react-d3-tree understands
  toD3Format() {
    if (!this.root) return null;

    const d3Data = { ...this.root };

    const traverse = (node) => {
      if (node.children.length === 0) {
        // Ensure even leaf nodes have a children array
        node.children = [];
        return;
      }

      // Recursively process children
      node.children.forEach(traverse);
    };

    traverse(d3Data);
    return d3Data;
  }

  // Insert a node into the BST
  insert(value) {
    const newNode = new Node(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }

    let currentNode = this.root;
    while (true) {
      if (value < currentNode.name) {
        if (!currentNode.children[0]) {
          currentNode.children[0] = newNode;
          return;
        }
        currentNode = currentNode.children[0];
      } else {
        if (!currentNode.children[1]) {
          currentNode.children[1] = newNode;
          return;
        }
        currentNode = currentNode.children[1];
      }
    }
  }

  // BFS Traversal - Returns nodes in the order they are visited
  bfs() {
    if (!this.root) return [];

    const queue = [this.root];
    const visitedOrder = [];

    while (queue.length > 0) {
      const currentNode = queue.shift();
      visitedOrder.push(currentNode.name);

      if (currentNode.children[0]) {
        queue.push(currentNode.children[0]);
      }
      if (currentNode.children[1]) {
        queue.push(currentNode.children[1]);
      }
    }
    return visitedOrder;
  }

  // DFS Pre-order Traversal
  dfsPreOrder() {
    if (!this.root) return [];
    const visitedOrder = [];

    function traverse(node) {
      visitedOrder.push(node.name);
      if (node.children[0]) traverse(node.children[0]);
      if (node.children[1]) traverse(node.children[1]);
    }

    traverse(this.root);
    return visitedOrder;
  }

  // DFS In-order Traversal
  dfsInOrder() {
      if (!this.root) return [];
      const visitedOrder = [];

      function traverse(node) {
          if (node.children[0]) traverse(node.children[0]);
          visitedOrder.push(node.name);
          if (node.children[1]) traverse(node.children[1]);
      }

      traverse(this.root);
      return visitedOrder;
  }
}