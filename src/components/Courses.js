import React from 'react';

function Courses() {
  const courses = [
    { name: "Arab tili", duration: "3 oy", price: "2 000 000 so'm" },
    { name: "Ingliz tili", duration: "4 oy", price: "4 000 000 so'm" },
    { name: "IT-dasturlash", duration: "12oy ", price: "2 000 000 so'm" },
  ];

  return (
    <div id="courses" className="section">
      <h2>Kurslarimiz</h2>
      {courses.map((course, index) => (
        <div key={index} className="course-card">
          <h3>{course.name}</h3>
          <p>Davomiyligi: {course.duration}</p>
          <p>Narxi: {course.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Courses;
