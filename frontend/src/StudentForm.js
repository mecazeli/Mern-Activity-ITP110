import React from "react";

function StudentForm({ formData, handleChange, handleSubmit, editingId }) {
  return (
    <div className="card p-4 shadow-sm">
      <h4 className="text-center mb-2 text-success fw-bold">Student Form</h4>


      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-4">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="number"
              name="age"
              placeholder="Enter Age"
              className="form-control"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              name="course"
              placeholder="Enter Course"
              className="form-control"
              value={formData.course}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success w-100">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
