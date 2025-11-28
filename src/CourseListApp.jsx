import React, { useState, useRef } from "react";

// CourseListApp.jsx
// Default-exported React component. Uses HTML5 drag-and-drop to reorder courses.
// Tailwind classes are used for styling. If you don't have Tailwind, replace classNames
// with your own CSS or simple inline styles.

import "./courses.css";

export default function CourseListApp() {
  const [courses, setCourses] = useState([
    "Data Structures",
    "Computer Networks",
    "Operating Systems",
    "Database Systems",
    "Machine Learning",
  ]);

  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (e, index) => {
    dragItem.current = index;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "dragging");
  };

  const handleDragEnter = (e, index) => {
    dragOverItem.current = index;
    e.preventDefault();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const fromIndex = dragItem.current;
    const toIndex = dragOverItem.current;
    if (fromIndex === null || toIndex === null || fromIndex === toIndex) return;

    const updated = [...courses];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    dragItem.current = null;
    dragOverItem.current = null;

    setCourses(updated);
  };

  return (
    <div className="container">
      <h1 className="title">Course List — Drag & Drop</h1>

      <div className="list" onDragOver={handleDragOver} onDrop={handleDrop}>
        {courses.map((course, idx) => (
          <div
            key={course}
            draggable
            onDragStart={(e) => handleDragStart(e, idx)}
            onDragEnter={(e) => handleDragEnter(e, idx)}
            className="list-item"
          >
            <span className="number">{idx + 1}</span>
            <span className="course">{course}</span>
            <span className="drag">⇅</span>
          </div>
        ))}
      </div>

      <h2 className="subtitle">Updated Order</h2>
      <ol className="order">
        {courses.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ol>
    </div>
  );
}
