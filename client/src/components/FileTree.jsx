import TreeNode from "./TreeNode";

const FileTree = ({ data, setTreeData }) => {
  return (
    <div>
      <TreeNode
        node={data}
        setTreeData={setTreeData}
      />
    </div>
  );
};

export default FileTree;