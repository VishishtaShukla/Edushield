import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import { X, Calendar, Clock, MapPin, Check } from 'lucide-react';

interface ScheduleMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  student?: Student;
}

export const ScheduleMeetingModal: React.FC<ScheduleMeetingModalProps> = ({
  isOpen,
  onClose,
  student,
}) => {
  const { scheduleMeeting, selectedStudentForMentorDetail } = useApp();
  const targetStudent = student || selectedStudentForMentorDetail;

  const [date, setDate] = useState('2026-08-22');
  const [time, setTime] = useState('14:30');
  const [meetingType, setMeetingType] = useState('In-person (Faculty Cabin)');
  const [agenda, setAgenda] = useState('Academic recovery strategy, attendance deficit discussion & late submission approval');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scheduleMeeting(targetStudent.id, {
      date,
      time,
      type: meetingType,
      agenda,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
        >
          <X size={18} />
        </button>

        <div className="mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
            Faculty Mentorship
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">Schedule 1-on-1 Mentoring Meeting</h2>
          <p className="text-xs text-slate-600">Booking counseling session with {targetStudent.name} ({targetStudent.rollNo})</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-800 block mb-1">Session Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>
            <div>
              <label className="font-bold text-slate-800 block mb-1">Time Slot</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-800 block mb-1">Meeting Format & Location</label>
            <select
              value={meetingType}
              onChange={(e) => setMeetingType(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="In-person (Faculty Cabin #304)">In-person (Faculty Cabin #304)</option>
              <option value="Virtual (Google Meet)">Virtual Video Call (Google Meet)</option>
              <option value="Department Conference Room">Department Conference Room</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-800 block mb-1">Agenda & Mentoring Objectives</label>
            <textarea
              rows={3}
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-sm transition flex items-center gap-2"
            >
              <Check size={14} />
              <span>Confirm & Send Calendar Invite</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
