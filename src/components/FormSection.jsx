import { Reorder, useDragControls } from "framer-motion"

export default function FormSection({section, SectionComponent, isCollapsed, isDraggable, addItem, updateItem, deleteItem, onUpdateTitle, onToggleCollapse, moveSection, deleteSection, clearSection}) {
  const dragControls = useDragControls();

  const cardContent = (
    <>
      {isDraggable && (
        <div 
          className="drag-handle"
          role="button"
          title="Drag to reorder"
          onPointerDown={(e) => dragControls.start(e)}
        >
	        &#8942;
        </div>
      )}
      <div className="section-body">
        <div className="section-main">
          <div className="section-header">
            <h2>
              <input
                type="text"
                name="sectionTitle"
                value={section.title}
                onChange={(e) => onUpdateTitle(section.id, e.target.value)}
              />
            </h2>
          </div>
          <div className={`section-form-wrapper ${isCollapsed ? "collapsed" : ""}`}>
            <div className="section-form">
              <SectionComponent
                id={section.id}
                data={section.data}
                onAdd={addItem}
                onUpdate={updateItem}
                onDelete={deleteItem}
              />
            </div>
          </div>
        </div>
        <div className={`section-control-panel ${isCollapsed ? "collapsed" : ""}`}>
          <button 
            type="button"
            title={isCollapsed ? "Expand" : "Collapse"}
            className="section-button"
            onClick={() => onToggleCollapse(section.id)}
          >
            {isCollapsed ? "\u002B" : "\u2212"}
          </button>

          {section.type !== "general" && (
            <>
              <button 
                type="button"
                title="Move Up"
                className="section-button"
                onClick={() => moveSection(section.id, -1)}
              >
                &uarr;
              </button>
              <button
                type="button" 
                title="Move Down"
                className="section-button" 
                onClick={() => moveSection(section.id, +1)}
              >
                &darr;
              </button>
              <button 
                type="button"
                title="Delete"
                className="section-button
                delete-section-button"
                onClick={() => deleteSection(section.id)}
              >
                &times;
              </button>
            </>
          )}

          <button
            type="button" 
            title="Clear"
            className="section-button clear-section-button" 
            onClick={() => clearSection(section.id)}>
            &#8634;
          </button>
        </div>
      </div>
    </>
  );

  if (isDraggable) {
    return (
      <Reorder.Item
        as="div"
        value={section}
        dragListener={false}
        dragControls={dragControls}
        className="form-section"
      >
        {cardContent}
      </Reorder.Item>
    );
  };
  
  return <div className="form-section">{cardContent}</div>;
};