// ids.js
//
// Picks an id for a new subject, class or set: one more than the biggest id
// already in the list. Ids only need to be unique among their neighbors
// (classes are looked up inside their subject, sets inside their class), and
// this keeps them short, predictable and easy to test.

export function nextId(items) {
  const ids = (items || []).map(item => Number(item?.id)).filter(Number.isFinite);
  return ids.length ? Math.max(...ids) + 1 : 1;
}

// All the classes in every subject, so a new class id never repeats one
// used anywhere else.
export const allClasses = (subjects) => (subjects || []).flatMap(s => s.classes || []);
