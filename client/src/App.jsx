import { useEffect, useState } from "react";

import FileTree from "./components/FileTree";
import Toolbar from "./components/Toolbar";

import { explorerData } from "./data";

import "./styles/explorer.css";

function App() {
  // LOAD FROM LOCAL STORAGE
  const [treeData, setTreeData] = useState(() => {
    const savedData = localStorage.getItem("fileExplorer");

    return savedData
      ? JSON.parse(savedData)
      : explorerData;
  });

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem(
      "fileExplorer",
      JSON.stringify(treeData)
    );
  }, [treeData]);

  // ADD NODE AT ROOT
  const addNode = (type) => {
    const name = prompt(`Enter ${type} name`);

    if (!name) return;

    const newNode = {
      id: Date.now(),
      name,
      type,
      children: type === "folder" ? [] : undefined,
    };

    setTreeData((prev) => ({
      ...prev,
      children: [...prev.children, newNode],
    }));
  };

  return (
    <div className="app-container">
      <div className="explorer">
        {/* HEADER */}
        <div className="header">
          EXPLORER
        </div>

        {/* TOOLBAR */}
        <Toolbar addNode={addNode} />

        {/* TREE */}
        <div className="tree-container">
          <FileTree
            data={treeData}
            setTreeData={setTreeData}
          />
        </div>
      </div>
    </div>
  );
}

export default App;