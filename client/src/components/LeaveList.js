import React from 'react';
import axios from 'axios';
import LeaveCard from './LeaveCard';

export default function LeaveList({ leaves, isAdmin, onRefresh }) {
  const handleApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve this leave request?')) return;

    try {
      await axios.put(`/api/leaves/${id}`, { status: 'approved' });
      alert('Leave request approved');
      onRefresh();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to approve leave');
    }
  };

  const handleReject = async (id) => {
    const comment = prompt('Provide a reason for rejection:');
    if (comment === null) return;

    try {
      await axios.put(`/api/leaves/${id}`, { 
        status: 'rejected',
        approvalComment: comment 
      });
      alert('Leave request rejected');
      onRefresh();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to reject leave');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this leave request?')) return;

    try {
      await axios.delete(`/api/leaves/${id}`);
      alert('Leave request deleted');
      onRefresh();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete leave');
    }
  };

  return (
    <div className="space-y-4">
      {leaves.map(leave => (
        <LeaveCard
          key={leave._id}
          leave={leave}
          isAdmin={isAdmin}
          onApprove={() => handleApprove(leave._id)}
          onReject={() => handleReject(leave._id)}
          onDelete={() => handleDelete(leave._id)}
        />
      ))}
    </div>
  );
}
