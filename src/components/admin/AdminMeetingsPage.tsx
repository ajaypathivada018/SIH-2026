import React, { useState } from 'react';
import { useMunicipal, ALL_WARD_STATS, type MeetingItem } from '../../context/MunicipalContext';
import { Calendar, Plus, Clock, CheckCircle2, ListTodo } from 'lucide-react';

export const AdminMeetingsPage: React.FC = () => {
  const { meetings, addMeeting, updateMeetingStatus } = useMunicipal();
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [wardNumber, setWardNumber] = useState<string>('All');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [agenda, setAgenda] = useState('');
  const [notes, setNotes] = useState('');
  const [actionItemInput, setActionItemInput] = useState('');
  const [actionItems, setActionItems] = useState<string[]>([]);

  const handleAddActionItem = () => {
    if (actionItemInput.trim()) {
      setActionItems([...actionItems, actionItemInput.trim()]);
      setActionItemInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !time || !agenda) return;

    const newMeeting: MeetingItem = {
      id: `m-${Date.now()}`,
      title,
      wardNumber: wardNumber === 'All' ? 'All' : Number(wardNumber),
      date,
      time,
      agenda,
      notes,
      actionItems,
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
    };

    addMeeting(newMeeting);
    setShowForm(false);
    // Reset
    setTitle(''); setWardNumber('All'); setDate(''); setTime(''); setAgenda(''); setNotes(''); setActionItems([]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-purple-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex justify-between items-center">
        <div>
          <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" />
            <span>Municipal Command</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Municipal Meetings</h1>
          <p className="text-indigo-100/90 text-sm mt-1">Schedule and track ward-level performance reviews and coordination meetings.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="hidden sm:flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold transition">
          <Plus className="w-5 h-5" />
          <span>New Meeting</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6 animate-in slide-in-from-top-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Schedule New Meeting</h2>
            <button onClick={() => setShowForm(false)} className="text-sm font-bold text-slate-500 hover:text-slate-800">Cancel</button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Meeting Title <span className="text-red-500">*</span></label>
                <input required type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Ward 3 Segregation Review" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Target Ward</label>
                <select value={wardNumber} onChange={e => setWardNumber(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
                  <option value="All">All Wards (General Review)</option>
                  {ALL_WARD_STATS.map(w => (
                    <option key={w.wardNumber} value={w.wardNumber}>Ward {w.wardNumber} — {w.wardName.split('—')[1]?.trim()}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Date <span className="text-red-500">*</span></label>
                <input required type="text" value={date} onChange={e => setDate(e.target.value)} placeholder="e.g., 25 Aug 2026" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Time <span className="text-red-500">*</span></label>
                <input required type="text" value={time} onChange={e => setTime(e.target.value)} placeholder="e.g., 10:00 AM" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Agenda <span className="text-red-500">*</span></label>
              <textarea required value={agenda} onChange={e => setAgenda(e.target.value)} rows={2} placeholder="Main topics to be discussed..." className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none" />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Meeting Notes / Expected Attendees</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Optional notes or attendee list..." className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none" />
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <label className="text-xs font-bold text-slate-700">Action Items (Press Add)</label>
              <div className="flex gap-2">
                <input type="text" value={actionItemInput} onChange={e => setActionItemInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddActionItem())} placeholder="e.g., Deploy additional awareness drive" className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                <button type="button" onClick={handleAddActionItem} className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-sm transition">Add</button>
              </div>
              {actionItems.length > 0 && (
                <ul className="space-y-1.5 mt-2">
                  {actionItems.map((item, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                      <ListTodo className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition">
                Schedule Meeting
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Meetings List */}
      <div className="space-y-4">
        {meetings.map(m => (
          <div key={m.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${m.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : m.status === 'Scheduled' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-800'}`}>
                    {m.status}
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-extrabold border border-slate-200">
                    Ward: {m.wardNumber}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{m.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium mt-2">
                  <div className="flex items-center space-x-1.5"><Calendar className="w-3.5 h-3.5 text-indigo-500" /><span>{m.date}</span></div>
                  <div className="flex items-center space-x-1.5"><Clock className="w-3.5 h-3.5 text-indigo-500" /><span>{m.time}</span></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-sm text-slate-700">
                  <strong className="text-slate-900 text-xs block mb-1">Agenda:</strong>
                  {m.agenda}
                </div>
                {m.notes && (
                  <div className="text-sm text-slate-600">
                    <strong className="text-slate-800 text-xs mr-1">Notes:</strong>{m.notes}
                  </div>
                )}
              </div>

              {m.actionItems.length > 0 && (
                <div className="pt-2">
                  <strong className="text-slate-900 text-xs block mb-2 uppercase tracking-wider">Action Items:</strong>
                  <ul className="space-y-2">
                    {m.actionItems.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="w-full md:w-auto md:min-w-[160px] flex flex-row md:flex-col gap-2 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
              {m.status === 'Scheduled' && (
                <>
                  <button onClick={() => updateMeetingStatus(m.id, 'Completed')} className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl font-bold text-xs transition text-center">
                    Mark Completed
                  </button>
                  <button onClick={() => updateMeetingStatus(m.id, 'Cancelled')} className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 px-4 py-2 rounded-xl font-bold text-xs transition text-center">
                    Cancel Meeting
                  </button>
                </>
              )}
              {m.status === 'Completed' && (
                <div className="flex-1 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-xl font-bold text-xs border border-emerald-100 text-center flex items-center justify-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" /><span>Completed</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
