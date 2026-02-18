// =======================
// Task Scheduler
// =======================

// 1️⃣ Define tasks
const tasks = [
  { name: "Task A", start: 9, end: 11, priority: "High" },
  { name: "Task B", start: 10, end: 12, priority: "Medium" },
  { name: "Task C", start: 13, end: 14, priority: "Low" },
  { name: "Task D", start: 11, end: 13, priority: "High" }
];

// 2️⃣ Sort tasks by start time
function sortTasksByStart(tasks) {
  return tasks.sort((a, b) => a.start - b.start);
}

// 3️⃣ Group tasks by priority
function groupTasksByPriority(tasks) {
  const groups = {};
  for (const task of tasks) {
    if (!groups[task.priority]) groups[task.priority] = [];
    groups[task.priority].push(task);
  }
  return groups;
}

// 4️⃣ Detect overlapping tasks
function findOverlappingTasks(tasks) {
  const sorted = sortTasksByStart([...tasks]); // copy to avoid modifying original
  const overlaps = [];

  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length && sorted[j].start < sorted[i].end; j++) {
      overlaps.push([sorted[i], sorted[j]]);
    }
  }

  return overlaps;
}

// 5️⃣ Optional: Estimate memory usage
function estimateMemoryUsage(tasks) {
  const sizePerTask = 3 * 8 + 50; // rough estimate: 3 numbers + string ~ 50 bytes
  return tasks.length * sizePerTask; // in bytes
}

// =======================
// Run and display results
// =======================

console.log("✅ Sorted Tasks by Start Time:");
console.table(sortTasksByStart([...tasks]));

console.log("✅ Tasks Grouped by Priority:");
console.log(groupTasksByPriority(tasks));

console.log("✅ Overlapping Tasks:");
const overlaps = findOverlappingTasks(tasks);
overlaps.forEach(pair => {
  console.log(`${pair[0].name} overlaps with ${pair[1].name}`);
});

console.log("✅ Estimated Memory Usage:", estimateMemoryUsage(tasks), "bytes");