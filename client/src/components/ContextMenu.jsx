const ContextMenu = ({
  x,
  y,
  visible,
  onRename,
  onDelete,
  onAddFile,
  onAddFolder,
  isFolder,
}) => {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: y,
        left: x,
        background: "#2d2d30",
        border: "1px solid #444",
        borderRadius: "6px",
        padding: "6px 0",
        zIndex: 1000,
        width: "160px",
        boxShadow: "0 0 10px rgba(0,0,0,0.4)",
      }}
    >
      {isFolder && (
        <>
          <div
            className="context-item"
            onClick={onAddFile}
          >
            New File
          </div>

          <div
            className="context-item"
            onClick={onAddFolder}
          >
            New Folder
          </div>
        </>
      )}

      <div
        className="context-item"
        onClick={onRename}
      >
        Rename
      </div>

      <div
        className="context-item delete"
        onClick={onDelete}
      >
        Delete
      </div>
    </div>
  );
};

export default ContextMenu;