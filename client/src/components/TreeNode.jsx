import { useState } from "react";

import {
  FaFolder,
  FaFolderOpen,
  FaFile,
} from "react-icons/fa";

import {
  SiJavascript,
  SiJson,
} from "react-icons/si";

import ContextMenu from "./ContextMenu";

const TreeNode = ({ node, setTreeData }) => {
  const [expand, setExpand] = useState(true);

  const [isEditing, setIsEditing] = useState(false);

  const [inputValue, setInputValue] = useState(node.name);

  const [menu, setMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
  });

  // FILE ICONS
  const getFileIcon = (fileName) => {
    if (fileName.endsWith(".js")) {
      return <SiJavascript color="#f7df1e" />;
    }

    if (fileName.endsWith(".json")) {
      return <SiJson color="#f0db4f" />;
    }

    if (fileName.endsWith(".css")) {
      return <FaFile color="#264de4" />;
    }

    return <FaFile color="#cccccc" />;
  };

  // DELETE NODE
  const deleteNode = (id) => {
    const removeNode = (node) => {
      if (!node.children) return node;

      return {
        ...node,
        children: node.children
          .filter((child) => child.id !== id)
          .map(removeNode),
      };
    };

    setTreeData((prev) => removeNode(prev));
  };

  // RENAME NODE
  const renameNode = (id, newName) => {
    const updateNode = (node) => {
      if (node.id === id) {
        return {
          ...node,
          name: newName,
        };
      }

      if (!node.children) return node;

      return {
        ...node,
        children: node.children.map(updateNode),
      };
    };

    setTreeData((prev) => updateNode(prev));
  };

  // ADD NODE
  const addNode = (parentId, type) => {
    const name = prompt(`Enter ${type} name`);

    if (!name) return;

    const newNode = {
      id: Date.now(),
      name,
      type,
      children: type === "folder" ? [] : undefined,
    };

    const insertNode = (node) => {
      if (node.id === parentId && node.type === "folder") {
        return {
          ...node,
          children: [...node.children, newNode],
        };
      }

      if (!node.children) return node;

      return {
        ...node,
        children: node.children.map(insertNode),
      };
    };

    setTreeData((prev) => insertNode(prev));

    setExpand(true);
  };

  // HANDLE ENTER
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      renameNode(node.id, inputValue);

      setIsEditing(false);
    }
  };

  // RIGHT CLICK MENU
  const handleContextMenu = (e) => {
    e.preventDefault();

    setMenu({
      visible: true,
      x: e.pageX,
      y: e.pageY,
    });
  };

  // CLOSE MENU
  window.onclick = () => {
    setMenu((prev) => ({
      ...prev,
      visible: false,
    }));
  };

  return (
    <div style={{ paddingLeft: "16px" }}>
      <div
        className="node"
        onContextMenu={handleContextMenu}
      >
        <div className="node-left">
          {node.type === "folder" && (
            <span
              className="arrow"
              onClick={() => setExpand(!expand)}
            >
              {expand ? "▼" : "▶"}
            </span>
          )}

          {/* ICONS */}
          {node.type === "folder" ? (
            expand ? (
              <FaFolderOpen color="#dcb67a" />
            ) : (
              <FaFolder color="#dcb67a" />
            )
          ) : (
            getFileIcon(node.name)
          )}

          {/* NAME */}
          {isEditing ? (
            <input
              type="text"
              value={inputValue}
              autoFocus
              onChange={(e) =>
                setInputValue(e.target.value)
              }
              onKeyDown={handleKeyDown}
            />
          ) : (
            <span>{node.name}</span>
          )}
        </div>

        {/* ACTIONS */}
        <div className="actions">
          {node.type === "folder" && (
            <>
              <button
                onClick={() =>
                  addNode(node.id, "file")
                }
              >
                +File
              </button>

              <button
                onClick={() =>
                  addNode(node.id, "folder")
                }
              >
                +Folder
              </button>
            </>
          )}

          <button
            onClick={() => setIsEditing(true)}
          >
            Rename
          </button>

          <button
            onClick={() => deleteNode(node.id)}
          >
            Delete
          </button>
        </div>
      </div>

      {/* CONTEXT MENU */}
      <ContextMenu
        visible={menu.visible}
        x={menu.x}
        y={menu.y}
        isFolder={node.type === "folder"}
        onRename={() => setIsEditing(true)}
        onDelete={() => deleteNode(node.id)}
        onAddFile={() =>
          addNode(node.id, "file")
        }
        onAddFolder={() =>
          addNode(node.id, "folder")
        }
      />

      {/* CHILDREN */}
      {expand &&
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            setTreeData={setTreeData}
          />
        ))}
    </div>
  );
};

export default TreeNode;