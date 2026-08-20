import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import { X, Send, MessageSquare, Mail, Smartphone } from 'lucide-react';

interface SendReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  student?: Student;
}

export const SendReminderModal: React.FC<SendReminderModalProps> = ({
  isOpen,
  onClose,
  student,
}) => {
  const { sendReminder, selectedStudentForMentorDetail } = useApp();
  const targetStudent = student || selectedStudentForMentorDetail;

  const [channel, setChannel] = useState<'email' | 'sms' | 'whatsapp'>('email');
  const [template, setTemplate] = useState('attendance_warning');
  const [customMessage, setCustomMessage] = useState(
    `Dear ${targetStudent?.name || 'Student'}, this is an urgent reminder from your Faculty Advisor regarding your current attendance (${targetStudent?.attendance || 60}%). Please meet me this week to discuss your recovery plan.`
  );

  if (!isOpen) return null;

  const handleTemplateChange = (val: string) => {
    setTemplate(val);
    if (val === 'attendance_warning') {
      setCustomMessage(`Dear ${targetStudent.name}, your current attendance is ${targetStudent.attendance}%, which is below the mandatory 75% threshold. Please attend upcoming lectures and meet me this week.`);
    } else if (val === 'assignment_due') {
      setCustomMessage(`Dear ${targetStudent.name}, you have ${targetStudent.pendingAssignmentsCount} pending course assignments. Please submit them before the deadline to prevent internal mark deduction.`);
    } else if (val === 'meeting_request') {
      setCustomMessage(`Dear ${targetStudent.name}, please schedule a 15-minute 1-on-1 advising session with Dr. Sarah Jenkins on the EduShield portal.`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendReminder(targetStudent.id, channel, customMessage);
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
            Instant Student Nudge
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">Send Nudge / Alert Reminder</h2>
          <p className="text-xs text-slate-600">Dispatches simulated multi-channel alert to {targetStudent.name} ({targetStudent.email}).</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-800 block mb-1">Dispatch Channel</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setChannel('email')}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 font-bold transition ${
                  channel === 'email'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Mail size={14} />
                <span>University Email</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel('sms')}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 font-bold transition ${
                  channel === 'sms'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Smartphone size={14} />
                <span>SMS Alert</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel('whatsapp')}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 font-bold transition ${
                  channel === 'whatsapp'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <MessageSquare size={14} />
                <span>WhatsApp Nudge</span>
              </button>
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-800 block mb-1">Preset Template</label>
            <select
              value={template}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="attendance_warning">Attendance Shortage Warning (Below 75%)</option>
              <option value="assignment_due">Overdue Coursework & Lab Notice</option>
              <option value="meeting_request">Urgent Faculty Mentoring Invitation</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-800 block mb-1">Notification Body</label>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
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
              <Send size={14} />
              <span>Dispatch Notification</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
