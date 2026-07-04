export function validateMove(assignmentId, targetTechnicianId, targetDayIndex, assignments) {
  const assignment = assignments.find((a) => a.id === assignmentId);

  if (!assignment) {
    return { valid: false, reason: "Asignación no encontrada" };
  }

  if (assignment.technicianId !== targetTechnicianId) {
    return { valid: false, reason: "Solo se permite mover dentro del mismo técnico" };
  }

  const occupied = assignments.find(
    (a) =>
      a.technicianId === targetTechnicianId &&
      a.dayIndex === targetDayIndex &&
      a.id !== assignmentId
  );

  if (occupied) {
    return { valid: true, reason: "", swap: true, targetAssignmentId: occupied.id };
  }

  return { valid: true, reason: "", swap: false };
}
