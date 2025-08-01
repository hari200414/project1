// Job apply form
import React, { useState } from "react";

const Apply = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    resume: null,
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("message", formData.message);
    data.append("resume", formData.resume);

    try {
      const res = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        setStatus("Application submitted successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
          resume: null,
        });
      } else {
        setStatus("Failed to submit application.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("An error occurred while submitting.");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white dark:bg-gray-900 shadow rounded">
      <h2 className="text-2xl font-semibold mb-4 dark:text-white">
        Apply for a Job
      </h2>
      {status && <p className="mb-4 text-sm text-blue-600">{status}</p>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300">Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300">
            Message (optional)
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
          ></textarea>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300">
            Upload Resume
          </label>
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default Apply;
