import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Plus,
  X,
  Pin,
  FileText,
  Key,
  Shield,
  Lock,
} from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { KeepNoteCard } from '../components/workspace/KeepNoteCard';
import { KeepNoteModal } from '../components/workspace/KeepNoteModal';
import { PasswordCard } from '../components/workspace/PasswordCard';
import { PasswordModal } from '../components/workspace/PasswordModal';

const INITIAL_PASSWORDS = [
  {
    id: 'pass-1',
    title: 'KTU Student Portal',
    username: 'SCET22CS045',
    password: 'Ktu@Student#2026',
    category: 'College Portal',
    website: 'app.ktu.edu.in',
    notes: 'Use for exam registration, internal marks view, and hall tickets.',
    isPinned: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pass-2',
    title: 'Campus High-Speed WiFi',
    username: 'scet_wifi_student',
    password: 'CampusWifi@2026',
    category: 'WiFi & Network',
    website: '',
    notes: "Connect to 'Student-5G'. Re-login every 30 days.",
    isPinned: false,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'pass-3',
    title: 'IEEE Student Branch',
    username: 'alex.morgan@ieee.org',
    password: 'IeeePro#9914',
    category: 'Academic & Library',
    website: 'ieee.org',
    notes: 'Member ID: 98452104',
    isPinned: false,
    updatedAt: new Date().toISOString(),
  },
];

export function Semester5() {
  const {
    notes,
    allSubjects,
    addNote,
    updateNote,
    deleteNote,
    togglePinNote,
  } = useAcademic();

  // Active Tab: 'notes' or 'passwords'
  const [activeTab, setActiveTab] = useState('notes');

  // Search query
  const [searchTerm, setSearchTerm] = useState('');

  // Note Modal state
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  // Passwords state
  const [passwords, setPasswords] = useState(() => {
    try {
      const saved = localStorage.getItem('grademate_passwords_v1');
      return saved ? JSON.parse(saved) : INITIAL_PASSWORDS;
    } catch {
      return INITIAL_PASSWORDS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('grademate_passwords_v1', JSON.stringify(passwords));
    } catch (e) {
      console.error('Failed to save passwords:', e);
    }
  }, [passwords]);

  // Password Modal state
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [editingPassword, setEditingPassword] = useState(null);

  // --- NOTES FILTERING ---
  const filteredNotes = useMemo(() => {
    if (!searchTerm.trim()) {
      return notes;
    }

    const q = searchTerm.toLowerCase().trim();
    return notes.filter((n) => {
      const titleMatch = (n.title || '').toLowerCase().includes(q);
      const contentMatch = (n.content || '').toLowerCase().includes(q);
      const subjectMatch = (n.subjectName || '').toLowerCase().includes(q);
      const codeMatch = (n.subjectCode || '').toLowerCase().includes(q);
      return titleMatch || contentMatch || subjectMatch || codeMatch;
    });
  }, [notes, searchTerm]);

  const pinnedNotes = useMemo(() => {
    return filteredNotes.filter((n) => !!n.isPinned);
  }, [filteredNotes]);

  const otherNotes = useMemo(() => {
    return filteredNotes.filter((n) => !n.isPinned);
  }, [filteredNotes]);

  // --- PASSWORDS FILTERING ---
  const filteredPasswords = useMemo(() => {
    if (!searchTerm.trim()) {
      return passwords;
    }

    const q = searchTerm.toLowerCase().trim();
    return passwords.filter((p) => {
      const titleMatch = (p.title || '').toLowerCase().includes(q);
      const userMatch = (p.username || '').toLowerCase().includes(q);
      const catMatch = (p.category || '').toLowerCase().includes(q);
      const notesMatch = (p.notes || '').toLowerCase().includes(q);
      return titleMatch || userMatch || catMatch || notesMatch;
    });
  }, [passwords, searchTerm]);

  const pinnedPasswords = useMemo(() => {
    return filteredPasswords.filter((p) => !!p.isPinned);
  }, [filteredPasswords]);

  const otherPasswords = useMemo(() => {
    return filteredPasswords.filter((p) => !p.isPinned);
  }, [filteredPasswords]);

  // --- NOTE HANDLERS ---
  const handleOpenNote = (note) => {
    setEditingNote(note);
    setNoteModalOpen(true);
  };

  const handleOpenNewNote = () => {
    setEditingNote(null);
    setNoteModalOpen(true);
  };

  const handleSaveNote = (payload) => {
    if (editingNote) {
      updateNote(editingNote.id, payload);
    } else {
      addNote(payload);
    }
  };

  // --- PASSWORD HANDLERS ---
  const handleOpenNewPassword = () => {
    setEditingPassword(null);
    setPasswordModalOpen(true);
  };

  const handleOpenEditPassword = (item) => {
    setEditingPassword(item);
    setPasswordModalOpen(true);
  };

  const handleSavePassword = (payload) => {
    if (editingPassword) {
      setPasswords((prev) =>
        prev.map((p) =>
          p.id === editingPassword.id
            ? { ...p, ...payload, updatedAt: new Date().toISOString() }
            : p
        )
      );
    } else {
      const newEntry = {
        ...payload,
        id: 'pass-' + Date.now(),
        updatedAt: new Date().toISOString(),
      };
      setPasswords((prev) => [newEntry, ...prev]);
    }
  };

  const handleDeletePassword = (id) => {
    setPasswords((prev) => prev.filter((p) => p.id !== id));
  };

  const handleTogglePinPassword = (id) => {
    setPasswords((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPinned: !p.isPinned } : p))
    );
  };

  // General Create button handler
  const handleCreateNew = () => {
    if (activeTab === 'notes') {
      handleOpenNewNote();
    } else {
      handleOpenNewPassword();
    }
  };

  return (
    <div className="space-y-6 pb-20 max-w-6xl mx-auto animate-fadeIn">
      {/* 1. HEADER WITH SLIDING BUTTON: Notes <-> Passwords */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight min-w-[130px] transition-all duration-300">
            {activeTab === 'notes' ? 'Notes' : 'Passwords'}
          </h1>

          {/* Real Sliding Physical Switch Pill */}
          <div className="p-1 bg-slate-200/90 dark:bg-[#121420] border border-slate-300 dark:border-white/[0.08] rounded-2xl inline-flex items-center shadow-inner relative select-none">
            {/* The animated sliding neon backdrop */}
            <div
              className="absolute top-1 bottom-1 left-1 w-28 sm:w-32 rounded-xl bg-[#9AF04F] shadow-neon-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
              style={{
                transform: activeTab === 'notes' ? 'translateX(0%)' : 'translateX(100%)',
              }}
            />

            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`relative z-10 w-28 sm:w-32 py-1.5 rounded-xl text-xs font-bold transition-colors duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === 'notes'
                  ? 'text-[#0A0D06]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileText
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeTab === 'notes' ? 'scale-110' : ''
                }`}
              />
              <span>Notes</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-black transition-colors duration-200 ${
                  activeTab === 'notes'
                    ? 'bg-[#0A0D06]/15 text-[#0A0D06]'
                    : 'bg-slate-300 dark:bg-white/[0.08] text-slate-700 dark:text-slate-300'
                }`}
              >
                {notes.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('passwords')}
              className={`relative z-10 w-28 sm:w-32 py-1.5 rounded-xl text-xs font-bold transition-colors duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === 'passwords'
                  ? 'text-[#0A0D06]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Key
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeTab === 'passwords' ? 'scale-110' : ''
                }`}
              />
              <span>Passwords</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-black transition-colors duration-200 ${
                  activeTab === 'passwords'
                    ? 'bg-[#0A0D06]/15 text-[#0A0D06]'
                    : 'bg-slate-300 dark:bg-white/[0.08] text-slate-700 dark:text-slate-300'
                }`}
              >
                {passwords.length}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. SEARCH BAR: dynamic based on active tab */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={
            activeTab === 'notes'
              ? 'Search your notes...'
              : 'Search saved accounts, usernames, or portals...'
          }
          className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#12141F] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.15] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#9AF04F] text-sm shadow-sm dark:shadow-md transition-colors"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 3. QUICK ADD INPUT BAR */}
      <div className="max-w-xl mx-auto">
        <div
          onClick={handleCreateNew}
          className="bg-white hover:bg-slate-50 dark:bg-[#12141F] dark:hover:bg-[#151826] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2] rounded-2xl px-5 py-3.5 flex items-center justify-between cursor-pointer shadow-sm dark:shadow-md transition-all group"
        >
          <span className="text-sm text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300 flex items-center gap-2">
            {activeTab === 'notes' ? (
              <>
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Take a note...</span>
              </>
            ) : (
              <>
                <Key className="w-4 h-4 text-slate-400" />
                <span>Add username & password...</span>
              </>
            )}
          </span>
          <span className="text-xs font-semibold text-[#9AF04F] bg-[#9AF04F]/10 px-2.5 py-1 rounded-lg">
            {activeTab === 'notes' ? '+ New Note' : '+ Add Password'}
          </span>
        </div>
      </div>

      {/* 4. CONTENT AREA WITH SMOOTH TAB TRANSITION */}
      <div key={activeTab} className="animate-tab-content">
        {activeTab === 'notes' ? (
          /* NOTES VIEW */
          filteredNotes.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-white/[0.08] max-w-md mx-auto my-8">
              <FileText className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {searchTerm ? 'No matching notes found' : 'No notes yet'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                {searchTerm
                  ? 'Try searching with different keywords.'
                  : 'Add your study notes, formulas, quick reminders or coursework points.'}
              </p>
              <button
                type="button"
                onClick={handleOpenNewNote}
                className="px-4 py-2 rounded-xl bg-[#9AF04F] text-[#0A0D06] text-xs font-black shadow-neon-sm hover:bg-[#8DE840] transition-colors"
              >
                Create Note
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* PINNED NOTES SECTION */}
              {pinnedNotes.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                    <Pin className="w-3 h-3 text-[#9AF04F] fill-current" />
                    <span>Pinned ({pinnedNotes.length})</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                    {pinnedNotes.map((note) => (
                      <KeepNoteCard
                        key={note.id}
                        note={note}
                        onOpen={handleOpenNote}
                        onTogglePin={togglePinNote}
                        onDelete={deleteNote}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* OTHER NOTES SECTION */}
              {otherNotes.length > 0 && (
                <div className="space-y-3">
                  {pinnedNotes.length > 0 && (
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                      <span>Others ({otherNotes.length})</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                    {otherNotes.map((note) => (
                      <KeepNoteCard
                        key={note.id}
                        note={note}
                        onOpen={handleOpenNote}
                        onTogglePin={togglePinNote}
                        onDelete={deleteNote}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : (
          /* PASSWORDS VIEW */
          filteredPasswords.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-white/[0.08] max-w-md mx-auto my-8">
              <Lock className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {searchTerm ? 'No matching passwords found' : 'No saved passwords yet'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                {searchTerm
                  ? 'Try searching with a different service or username.'
                  : 'Securely save usernames and passwords for student portals, college Wi-Fi, and academic tools.'}
              </p>
              <button
                type="button"
                onClick={handleOpenNewPassword}
                className="px-4 py-2 rounded-xl bg-[#9AF04F] text-[#0A0D06] text-xs font-black shadow-neon-sm hover:bg-[#8DE840] transition-colors"
              >
                Add Password
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* PINNED PASSWORDS */}
              {pinnedPasswords.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                    <Pin className="w-3 h-3 text-[#9AF04F] fill-current" />
                    <span>Pinned ({pinnedPasswords.length})</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                    {pinnedPasswords.map((item) => (
                      <PasswordCard
                        key={item.id}
                        item={item}
                        onEdit={handleOpenEditPassword}
                        onDelete={handleDeletePassword}
                        onTogglePin={handleTogglePinPassword}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* OTHER PASSWORDS */}
              {otherPasswords.length > 0 && (
                <div className="space-y-3">
                  {pinnedPasswords.length > 0 && (
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                      <span>Accounts ({otherPasswords.length})</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                    {otherPasswords.map((item) => (
                      <PasswordCard
                        key={item.id}
                        item={item}
                        onEdit={handleOpenEditPassword}
                        onDelete={handleDeletePassword}
                        onTogglePin={handleTogglePinPassword}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>

      {/* 5. FLOATING "+" BUTTON (Mobile First) */}
      <button
        type="button"
        onClick={handleCreateNew}
        className="fixed bottom-20 right-5 z-40 w-14 h-14 rounded-full bg-[#9AF04F] hover:bg-[#8DE840] text-[#0A0D06] flex items-center justify-center shadow-neon-glow active:scale-95 transition-all"
        title={activeTab === 'notes' ? 'Create Note' : 'Add Password'}
      >
        <Plus className="w-7 h-7 stroke-[3]" />
      </button>

      {/* 6. NOTE EDITOR MODAL */}
      <KeepNoteModal
        isOpen={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        onSave={handleSaveNote}
        onDelete={deleteNote}
        noteToEdit={editingNote}
        allSubjects={allSubjects}
      />

      {/* 7. PASSWORD MODAL */}
      <PasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSave={handleSavePassword}
        onDelete={handleDeletePassword}
        itemToEdit={editingPassword}
      />
    </div>
  );
}

export const SemesterView = Semester5;
export default Semester5;
