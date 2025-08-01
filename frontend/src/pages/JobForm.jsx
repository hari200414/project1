// Job post form
import React, { useState, useEffect } from "react";

const JobForm = ({ onSubmit, initialData = {}, isEditing }) => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    ...initialData,
  });

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({ ...prev, ...initialData }));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData); // parent handles fetch logic
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 p-6 rounded shadow-md space-y-4"
    >
      <h2 className="text-xl font-bold mb-2 dark:text-white">
        {isEditing ? "Edit Job" : "Post New Job"}
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <input
        type="text"
        name="company"
        placeholder="Company Name"
        value={formData.company}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <input
        type="text"
        name="salary"
        placeholder="Salary"
        value={formData.salary}
        onChange={handleChange}
        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />

      <textarea
        name="description"
        placeholder="Job Description"
        value={formData.description}
        onChange={handleChange}
        rows="4"
        required
        className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      ></textarea>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        {isEditing ? "Update Job" : "Post Job"}
      </button>
    </form>
  );
};

export default JobForm;
