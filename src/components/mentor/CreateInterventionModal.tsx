import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import { X, PlusCircle, Check } from 'lucide-react';

interface CreateInterventionModalProps {
  isOpen: boolean;
  onClose: () => void;
  student?: Student;
}

export const CreateInterventionModal: React.FC<CreateInterventionModalProps> = ({
  isOpen,
  onClose,
  student,
}) => {
  const { addIntervention, selectedStudentForMentorDetail } = useApp();
  const targetStudent = student || selectedStudentForMentorDetail;

  const [strategy, setStrategy] = useState('Peer Tutoring & Remedial Attendance Contract');
  const [assignedTutor, setAssignedTutor] = useState('Sneha Roy (Dean Honor List, Sem 5)');
  const [reviewWeeks, setReviewWeeks] = useState('3 Weeks');
  const [notes, setNotes] = useState('Mandatory attendance in weekly remedial classes; 100% submission of pending lab assignments.');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addIntervention(targetStudent.id, {
      mentorAction: `${strategy} — Assigned Tutor: ${assignedTutor}`,
      notes: `${notes} (Target Review: in ${reviewWeeks})`,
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
            Official Intervention Protocol
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">Create Student Intervention Plan</h2>
          <p className="text-xs text-slate-600">Formulate a strategic recovery action plan for {targetStudent.name} ({targetStudent.rollNo}).</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-800 block mb-1">Intervention Framework</label>
            <select
              value={strategy}
              onChange={(e) => setStrategy(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="Peer Tutoring & Remedial Attendance Contract">Peer Tutoring & Remedial Attendance Contract</option>
              <option value="Department Academic Counseling & Weekly Checkpoints">Department Academic Counseling & Weekly Checkpoints</option>
              <option value="Attendance Recovery Waiver with Dean Approval">Attendance Recovery Waiver with Dean Approval</option>
              <option value="Custom Coursework Catchup Track">Custom Coursework Catchup Track</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-800 block mb-1">Assigned Peer Tutor / TA</label>
              <input
                type="text"
                value={assignedTutor}
                onChange={(e) => setAssignedTutor(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>
            <div>
              <label className="font-bold text-slate-800 block mb-1">Milestone Review Period</label>
              <select
                value={reviewWeeks}
                onChange={(e) => setReviewWeeks(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              >
                <option value="2 Weeks">2 Weeks</option>
                <option value="3 Weeks">3 Weeks</option>
                <option value="4 Weeks">4 Weeks (Monthly)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-800 block mb-1">Action Items & Deliverables</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
              <span>Activate Intervention</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
