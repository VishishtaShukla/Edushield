import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Send } from 'lucide-react';

interface SupportRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportRequestModal: React.FC<SupportRequestModalProps> = ({ isOpen, onClose }) => {
  const { activeStudent, showToast } = useApp();
  const [topic, setTopic] = useState('attendance_recovery');
  const [message, setMessage] = useState('');
  const [preferrvmhvmgvedSlot, setPreferredSlot] = useState('Friday Afternoon');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      'Counseling Request Sent',
      `Your meeting request has been dispatched to ${activeStudent.mentorName}. You will receive confirmation via email.`,
      'success'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 max-w-lg w-full p-6 relative text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X size={18} />
        </button>

        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-950 px-2.5 py-0.5 rounded-md border border-indigo-800">
            Student Support & Mentoring
          </span>
          <h2 className="text-lg font-bold text-white mt-2">Request 1-on-1 Advisor Session</h2>
          <p className="text-xs text-slate-400">Connect directly with {activeStudent.mentorName} for personalized academic guidance.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-300 block mb-1">Assistance Category</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="attendance_recovery">Attendance Shortage & Medical Waiver</option>
              <option value="subject_tutoring">Difficulty in Core Subjects (OS / Math / ML)</option>
              <option value="assignment_extension">Assignment Grace Period Request</option>
              <option value="personal_counseling">Personal / Mental Well-being Counseling</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Preferred Time Slot</label>
            <input
              type="text"
              value={preferredSlot}
              onChange={(e) => setPreferredSlot(e.target.value)}
              placeholder="e.g. Thursday 3:00 PM - 4:00 PM"
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Brief Note for Mentor</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Explain the reason for attendance dip or subject challenges..."
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 shadow-md transition flex items-center gap-2"
            >
              <Send size={14} />
              <span>Send Request</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
