import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  filteredTasks,
  filter,
  setFilter,
  loading,
  editId,
  editText,
  setEditText,
  updatingId,
  togglingId,
  deletingId,
  addingTask,
  handleToggle,
  handleUpdate,
  handleDelete,
  setEditId,
  setError,
  onReorder,
}) {
  const handleDragEnd = (result) => {
    const { destination, source } = result;
    if (
      !destination ||
      (destination.droppableId === source.droppableId &&
        destination.index === source.index)
    ) {
      return;
    }
    if (onReorder) {
      onReorder(source.index, destination.index);
    }
  };

  return (
    <>
     
      {loading ? (
        <div className="loading-state">
          <span>Loading tasks...</span>
        </div>
      ) : tasks.length === 0 ? (
        
        <p className="empty-state">
          No tasks yet. Add one above.
        </p>
      ) : (
        <>
          
          <div className="task-filters">
            {["all", "pending", "completed", "high", "medium", "low"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`filter-btn ${filter === f ? "active" : ""}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {tasks.length > 1 && (
            <p className="mb-2 text-xs text-[var(--muted)]">
              {filter === "all"
                ? "Drag tasks using the handle to reorder your queue."
                : "Switch filter to \"All\" to drag and reorder tasks."}
            </p>
          )}

          {filteredTasks.length === 0 ? (
            <p className="empty-state">
              No {filter} tasks found.
            </p>
          ) : (
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="tasks-list">
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="grid gap-2.5"
                  >
                    {filteredTasks.map((t, index) => (
                      <Draggable
                        key={String(t.id)}
                        draggableId={String(t.id)}
                        index={index}
                        isDragDisabled={filter !== "all" || Boolean(editId)}
                      >
                        {(dragProvided, snapshot) => (
                          <div
                            ref={dragProvided.innerRef}
                            {...dragProvided.draggableProps}
                          >
                            <TaskItem
                              t={t}
                              editId={editId}
                              editText={editText}
                              setEditText={setEditText}
                              updatingId={updatingId}
                              togglingId={togglingId}
                              deletingId={deletingId}
                              addingTask={addingTask}
                              handleToggle={handleToggle}
                              handleUpdate={handleUpdate}
                              handleDelete={handleDelete}
                              setEditId={setEditId}
                              setError={setError}
                              dragHandleProps={dragProvided.dragHandleProps}
                              isDragging={snapshot.isDragging}
                              isDragDisabled={filter !== "all" || Boolean(editId)}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          )}
        </>
      )}
    </>
  );
}

export default TaskList;