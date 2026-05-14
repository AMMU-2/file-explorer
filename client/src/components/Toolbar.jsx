const Toolbar = ({ addNode }) => {
  return (
    <div className="toolbar">
      <button onClick={() => addNode("file")}>
        + New File
      </button>

      <button onClick={() => addNode("folder")}>
        + New Folder
      </button>
    </div>
  );
};

export default Toolbar;