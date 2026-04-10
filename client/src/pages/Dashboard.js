import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Navbar from '../components/Navbar';
import LeaveForm from '../components/LeaveForm';
import LeaveList from '../components/LeaveList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchLeaves();
  }, [user, refreshTrigger]);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/leaves');
      setLeaves(response.data.data);
      setError('');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch leaves');
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveSubmit = () => {
    setShowForm(false);
    setRefreshTrigger(prev => prev + 1);
  };

  const stats = {
    total: leaves.length,
    pending: leaves.filter(l => l.status === 'pending').length,
    approved: leaves.filter(l => l.status === 'approved').length,
    rejected: leaves.filter(l => l.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={logout} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {user?.role === 'admin' ? 'Leave Management Dashboard' : 'My Leave Dashboard'}
          </h1>
          <p className="text-gray-600 mt-2">Welcome, {user?.name}!</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card bg-blue-50 border-l-4 border-blue-600">
            <div className="text-sm text-blue-600 font-medium">Total Requests</div>
            <div className="text-3xl font-bold text-blue-900 mt-2">{stats.total}</div>
          </div>
          <div className="card bg-yellow-50 border-l-4 border-yellow-600">
            <div className="text-sm text-yellow-600 font-medium">Pending</div>
            <div className="text-3xl font-bold text-yellow-900 mt-2">{stats.pending}</div>
          </div>
          <div className="card bg-green-50 border-l-4 border-green-600">
            <div className="text-sm text-green-600 font-medium">Approved</div>
            <div className="text-3xl font-bold text-green-900 mt-2">{stats.approved}</div>
          </div>
          <div className="card bg-red-50 border-l-4 border-red-600">
            <div className="text-sm text-red-600 font-medium">Rejected</div>
            <div className="text-3xl font-bold text-red-900 mt-2">{stats.rejected}</div>
          </div>
        </div>

        {error && (
          <div className="alert-error mb-4">
            {error}
          </div>
        )}

        {/* Action Button and Form */}
        <div className="mb-8">
          {user?.role === 'employee' && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary"
            >
              {showForm ? 'Cancel' : '+ Request a Leave'}
            </button>
          )}
        </div>

        {showForm && user?.role === 'employee' && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-4">New Leave Request</h2>
            <LeaveForm onSubmit={handleLeaveSubmit} />
          </div>
        )}

        {/* Leave Requests List */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">
            {user?.role === 'admin' ? 'All Leave Requests' : 'My Leave Requests'}
          </h2>
          
          {loading ? (
            <p className="text-center text-gray-600 py-8">Loading leaves...</p>
          ) : leaves.length === 0 ? (
            <p className="text-center text-gray-600 py-8">No leave requests found</p>
          ) : (
            <LeaveList leaves={leaves} isAdmin={user?.role === 'admin'} onRefresh={() => setRefreshTrigger(prev => prev + 1)} />
          )}
        </div>
      </div>
    </div>
  );
}
