import React, { useState } from 'react';
import axios from 'axios';

export default function LeaveForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    leaveType: 'casual',
    startDate: '',
    endDate: '',
    numberOfDays: '',
    reason: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateDays = (start, end) => {
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      setFormData(prev => ({
        ...prev,
        numberOfDays: Math.max(1, days)
      }));
    }
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    const newFormData = {
      ...formData,
      [name]: value
    };
    setFormData(newFormData);
    
    if (name === 'startDate' || name === 'endDate') {
      calculateDays(
        name === 'startDate' ? value : newFormData.startDate,
        name === 'endDate' ? value : newFormData.endDate
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('/api/leaves', {
        ...formData,
        numberOfDays: parseInt(formData.numberOfDays)
      });
      
      alert('Leave request submitted successfully!');
      onSubmit();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit leave request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="alert-error">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Leave Type
          </label>
          <select
            name="leaveType"
            className="input-field"
            value={formData.leaveType}
            onChange={handleChange}
            required
          >
            <option value="casual">Casual</option>
            <option value="sick">Sick</option>
            <option value="annual">Annual</option>
            <option value="maternity">Maternity</option>
            <option value="paternity">Paternity</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Days
          </label>
          <input
            type="number"
            name="numberOfDays"
            className="input-field"
            value={formData.numberOfDays}
            readOnly
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            className="input-field"
            value={formData.startDate}
            onChange={handleDateChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            className="input-field"
            value={formData.endDate}
            onChange={handleDateChange}
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reason for Leave
        </label>
        <textarea
          name="reason"
          className="input-field resize-none"
          rows="4"
          placeholder="Please provide a reason for your leave request..."
          value={formData.reason}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Submitting...' : 'Submit Leave Request'}
      </button>
    </form>
  );
}
