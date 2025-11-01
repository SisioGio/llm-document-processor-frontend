import React, { useState, useEffect } from 'react';
import apiClient from './../utils/apiClient';

const ProjectStarter = () => {
  const [formData, setFormData] = useState({
    language: 'HTML, CSS',
    name: 'SimpleWebsite',
    description: 'A simple HTML website with CSS styling',
    libraries: '',
    preferences: ''
  });

  const [jobId, setJobId] = useState(null);
  const [status, setStatus] = useState(null);
  const [projectUrl, setProjectUrl] = useState(null);
  const [error, setError] = useState(null);

  const reset = () => {
    setFormData({
      language: 'HTML, CSS',
      name: 'SimpleWebsite',
      description: 'A simple HTML website with CSS styling',
      libraries: '',
      preferences: ''
    });
    setJobId(null);
    setStatus(null);
    setProjectUrl(null);
    setError(null);
  };

  useEffect(() => {
    let interval;
    if (jobId) {
      interval = setInterval(async () => {
        try {
          const res = await apiClient.get(`project/status?job_id=${jobId}`);
          setStatus(res.data.status);
          if (res.data.status === 'COMPLETED') {
            setProjectUrl(res.data.project_url);
            clearInterval(interval);
          } else if (res.data.status === 'ERROR') {
            setError('Something went wrong while generating the project.');
            clearInterval(interval);
          }
        } catch (err) {
          setError('Failed to fetch project status.');
          clearInterval(interval);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [jobId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData((prev) => ({ ...prev, description: e.target.result }));
      };
      reader.readAsText(file);
    } else {
      setError('Please upload a valid .txt file.');
    }
  };

  const handleStartProject = async (e) => {
    e.preventDefault();
    setError(null);
    setStatus(null);
    setProjectUrl(null);

    try {
      const response = await apiClient.post('project/start', {
        language: formData.language,
        name: formData.name,
        description: formData.description,
        libraries: formData.libraries.split(',').map(lib => lib.trim()),
        preferences: formData.preferences
      });
      if (response.data.job_id) {
        setJobId(response.data.job_id);
        setStatus('NEW');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to start project.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-slate-900 bg-opacity-60 p-8 rounded-2xl shadow-2xl backdrop-blur-md space-y-6">
        <h2 className="text-3xl font-bold text-white text-center drop-shadow-md">🚀 Start a New Project</h2>
        {error && <p className="text-red-400 text-center">{error}</p>}

        {/* SHOW FORM IF NO JOB STARTED */}
        {!jobId && (
          <form onSubmit={handleStartProject} className="space-y-6">
            {['language', 'name', 'libraries', 'preferences'].map((field) => (
              <div key={field}>
                <input
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  className="w-full p-4 bg-slate-800 bg-opacity-70 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                  required={field !== 'libraries' && field !== 'preferences'}
                />
              </div>
            ))}

            <div>
              <label className="block mb-1 text-white font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Project Description"
                rows={3}
                className="w-full p-4 bg-slate-800 bg-opacity-70 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-white font-medium">Or upload a .txt file</label>
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                className="w-full bg-slate-700 text-white rounded-lg p-2 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-700 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold tracking-wide transition duration-200 shadow-md hover:shadow-xl"
            >
              🔧 Start Project
            </button>
          </form>
        )}

        {/* GENERATION STATUS CONTAINER */}
        {jobId && (
          <div className="text-center mt-8 space-y-4 p-6 bg-slate-800 rounded-xl shadow-xl border border-purple-700">
            <h3 className="text-xl font-semibold text-white">
              {status !== 'COMPLETED' ? '⚙️ Generating Your Project...' : '✅ Project Ready!'}
            </h3>

            <p className="text-purple-300">Status: {status}</p>

            <button
              disabled={!projectUrl}
              onClick={() => window.open(projectUrl, '_blank')}
              className={`w-full py-3 rounded-lg font-semibold transition duration-200 ${
                projectUrl
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              {projectUrl ? '⬇️ Download Your Project' : 'Preparing Download...'}
            </button>

            <button
              onClick={reset}
              className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium mt-2 transition"
            >
              🔄 Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectStarter;
