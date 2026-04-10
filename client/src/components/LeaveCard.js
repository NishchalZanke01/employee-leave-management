import React from 'react';

const getStatusColor = (status) => {
  switch (status) {
    case 'approved':
      return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' };
    case 'rejected':
      return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' };
    case 'pending':
    default:
      return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' };
  }
};

const getLeaveTypeColor = (type) => {
  const colors = {
    sick: 'bg-red-100 text-red-800',
    casual: 'bg-blue-100 text-blue-800',
    annual: 'bg-green-100 text-green-800',
    maternity: 'bg-pink-100 text-pink-800',
    paternity: 'bg-indigo-100 text-indigo-800',
    unpaid: 'bg-gray-100 text-gray-800'
  };
  return colors[type] || colors.casual;
};

export default function LeaveCard({ leave, isAdmin, onApprove, onReject, onDelete }) {
  const statusColor = getStatusColor(leave.status);
  const startDate = new Date(leave.startDate).toLocaleDateString();
  const endDate = new Date(leave.endDate).toLocaleDateString();
  const approvalDate = leave.approvalDate ? new Date(leave.approvalDate).toLocaleDateString() : null;

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          {isAdmin && (
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-medium">Employee:</span> {leave.employeeName}
            </p>
          )}
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLeaveTypeColor(leave.leaveType)}`}>
              {leave.leaveType.charAt(0).toUpperCase() + leave.leaveType.slice(1)}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusColor.bg} ${statusColor.text} ${statusColor.border}`}>
              {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide">Start Date</p>
          <p className="font-medium text-gray-900">{startDate}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide">End Date</p>
          <p className="font-medium text-gray-900">{endDate}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide">Days</p>
          <p className="font-medium text-gray-900">{leave.numberOfDays}</p>
        </div>
        {approvalDate && (
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-wide">Approved On</p>
            <p className="font-medium text-gray-900">{approvalDate}</p>
          </div>
        )}
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Reason:</span></p>
        <p className="text-gray-700 bg-gray-50 p-2 rounded text-sm">{leave.reason}</p>
      </div>

      {leave.approvalComment && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Approval Comment:</span></p>
          <p className="text-gray-700 bg-gray-50 p-2 rounded text-sm">{leave.approvalComment}</p>
        </div>
      )}

      {isAdmin && leave.status === 'pending' && (
        <div className="flex gap-2">
          <button
            onClick={onApprove}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm"
          >
            Approve
          </button>
          <button
            onClick={onReject}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium text-sm"
          >
            Reject
          </button>
        </div>
      )}

      {!isAdmin && leave.status === 'pending' && (
        <button
          onClick={onDelete}
          className="w-full px-4 py-2 btn-danger"
        >
          Delete Request
        </button>
      )}
    </div>
  );
}
