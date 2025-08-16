import React, { useState, useCallback } from 'react';
import Tree from 'react-d3-tree';
import { BST } from '../algorithms/BST';

const TreeVisualizer = () => {
  const [tree, setTree] = useState(new BST());
  const [treeData, setTreeData] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [visitedNodes, setVisitedNodes] = useState([]);

  // Helper function to update the tree and its visual representation
  const updateTree = useCallback((newTree) => {
    setTree(newTree);
    setTreeData(newTree.toD3Format());
  }, []);

  // Handle node insertion
  const handleInsert = () => {
    const value = parseInt(inputValue, 10);
    if (isNaN(value)) {
      alert('Please enter a valid number.');
      return;
    }
    const newTree = tree;
    newTree.insert(value);
    updateTree(newTree);
    setInputValue('');
  };

  // Animate the traversal visualization
  const animateTraversal = (nodes) => {
    let i = 0;
    const interval = setInterval(() => {
      if (i >= nodes.length) {
        clearInterval(interval);
        // Reset node styles after animation
        setTimeout(() => setVisitedNodes([]), 1000);
        return;
      }
      setVisitedNodes((prev) => [...prev, nodes[i]]);
      i++;
    }, 500); // 500ms delay between highlighting nodes
  };

  const handleBfs = () => {
    const traversalOrder = tree.bfs();
    animateTraversal(traversalOrder);
  };
  
  const handleDfsPreOrder = () => {
    const traversalOrder = tree.dfsPreOrder();
    animateTraversal(traversalOrder);
  };
  
  const handleDfsInOrder = () => {
      const traversalOrder = tree.dfsInOrder();
      animateTraversal(traversalOrder);
  };

  // Custom styling for nodes
  const renderCustomNode = ({ nodeDatum }) => (
    <g>
      <circle
        r={20}
        fill={visitedNodes.includes(nodeDatum.name) ? 'red' : '#00bfff'}
        stroke="black"
        strokeWidth={1}
      />
      <text fill="black" strokeWidth="0.5" x="0" y="5" textAnchor="middle">
        {nodeDatum.name}
      </text>
    </g>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div style={{ padding: '10px', borderBottom: '1px solid black' }}>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a number"
        />
        <button onClick={handleInsert}>Insert</button>
        <button onClick={handleBfs} style={{ marginLeft: '10px' }}>BFS</button>
        <button onClick={handleDfsPreOrder} style={{ marginLeft: '10px' }}>DFS Pre-Order</button>
        <button onClick={handleDfsInOrder} style={{ marginLeft: '10px' }}>DFS In-Order</button>
      </div>
      <div style={{ flex: 1, width: '100%', height: '100%' }}>
        {treeData && (
          <Tree
            data={treeData}
            orientation="vertical"
            pathFunc="step"
            translate={{ x: 300, y: 50 }}
            renderCustomNodeElement={renderCustomNode}
          />
        )}
      </div>
    </div>
  );
};

export default TreeVisualizer;