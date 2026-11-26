import { Reorder, useDragControls } from "framer-motion"

export default function FormSection({section, SectionComponent, isCollapsed, isDraggable, addItem, updateItem, deleteItem, onUpdateTitle, onToggleCollapse, moveSection, deleteSection, clearSection}) {
  const dragControls = useDragControls();

  const cardContent = (
    <>
      <div className="section-main">
        {isDraggable && (
          <div 
            className="drag-handle"
            role="button"
            title="Drag to reorder"
            onMouseDown={(e) => dragControls.start(e)}
          >
            &#9776;
          </div>
        )}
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
        <div className={`section-body-wrapper ${isCollapsed ? "collapsed" : ""}`}>
          <div className="section-body">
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
          {isCollapsed ? "+" : "-"}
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