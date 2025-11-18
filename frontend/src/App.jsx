import React, { useState, useEffect } from 'react';
import { Send, List, User, CheckCircle, Clock, LogOut, LogIn, Shield, FileText, Tag } from 'lucide-react';

const API_BASE_URL = 'http://localhost:3000/api';

// --- CONSTANTS FOR DROPDOWNS ---
const HALL_OPTIONS = ["North Hall", "South Hall", "East Hall", "West Hall", "Main Dorm"];
const CATEGORY_OPTIONS = ["Plumbing", "Electrical", "Furniture", "Internet/Wi-Fi", "Cleaning", "Other"];

const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try { return new Date(dateString).toLocaleString(); } catch { return 'Invalid Date'; }
};

// --- COMPONENT: Navbar ---
const Navbar = ({ user, onLogout, onLoginClick }) => (
    <nav className="bg-indigo-700 text-white shadow-md px-6 py-4 flex justify-between items-center rounded-b-xl mb-8">
        <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6" />
            <span className="font-bold text-xl tracking-tight">HallManage</span>
        </div>
        <div>
            {user ? (
                <div className="flex items-center space-x-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold">{user.username}</p>
                        <p className="text-xs text-indigo-200 uppercase tracking-wider">{user.role}</p>
                    </div>
                    <button onClick={onLogout} className="bg-indigo-800 hover:bg-indigo-900 text-white px-4 py-2 rounded-lg flex items-center transition text-sm">
                        <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                </div>
            ) : (
                <button onClick={onLoginClick} className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-4 py-2 rounded-lg flex items-center transition text-sm">
                    <LogIn className="w-4 h-4 mr-2" /> Login
                </button>
            )}
        </div>
    </nav>
);

// --- COMPONENT: LoginModal ---
const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password, role }),
            });
            const data = await response.json();
            if (response.ok) {
                onLoginSuccess(data); 
                onClose();
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            setError('Server error. Is backend running?');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">✕</button>
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Welcome Back</h2>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <div className="flex mt-1 space-x-2">
                            {['student', 'teacher'].map(r => (
                                <button key={r} type="button" onClick={() => setRole(r)} className={`flex-1 py-2 rounded-md text-sm font-medium border capitalize ${role === r ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-300'}`}>
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Username</label>
                        <input type="text" required className="mt-1 block w-full px-3 py-2 border rounded-md" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" required className="mt-1 block w-full px-3 py-2 border rounded-md" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-indigo-300">
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};

// --- COMPONENT: ComplaintForm (Updated Schema) ---
const ComplaintForm = ({ onComplaintSubmitted, user }) => {
    const [hallName, setHallName] = useState(HALL_OPTIONS[0]);
    const [roomNumber, setRoomNumber] = useState('');
    const [studentId, setStudentId] = useState('');
    const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!roomNumber || !description || !studentId) {
            setMessage('❌ Please fill out all required fields.');
            return;
        }
        setIsSubmitting(true);
        
        const newComplaint = {
            hallName,
            roomNumber: roomNumber.trim(),
            studentId: studentId.trim(),
            category,
            description: description.trim(),
            userId: user.id, // Send Account ID (from login)
        };

        try {
            const response = await fetch(`${API_BASE_URL}/complaints`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newComplaint),
            });
            const data = await response.json();
            if (response.ok) {
                setMessage('✅ Complaint submitted successfully!');
                setRoomNumber('');
                setStudentId('');
                setDescription('');
                if (onComplaintSubmitted) onComplaintSubmitted(data);
            } else {
                setMessage(`❌ Error: ${data.error}`);
            }
        } catch (error) {
            setMessage('❌ Network error.');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setMessage(''), 5000);
        }
    };

    return (
        <div className="p-6 bg-white shadow-xl rounded-xl w-full max-w-lg mx-auto border-t-4 border-indigo-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Send className="mr-2 h-6 w-6 text-indigo-500" /> Submit Complaint
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hall Name Dropdown */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Hall Name</label>
                    <select value={hallName} onChange={(e) => setHallName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg">
                        {HALL_OPTIONS.map(hall => <option key={hall} value={hall}>{hall}</option>)}
                    </select>
                </div>

                <div className="flex space-x-4">
                    {/* Student ID */}
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Student ID</label>
                        <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g. 2023001" />
                    </div>
                    {/* Room Number */}
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Room Number</label>
                        <input type="text" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="e.g. 204" />
                    </div>
                </div>

                {/* Category Dropdown */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Problem Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg">
                        {CATEGORY_OPTIONS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Describe the issue..."></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className={`w-full py-2 px-4 rounded-lg text-white transition ${isSubmitting ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                    {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                </button>
                {message && <p className={`text-center text-sm ${message.includes('❌') ? 'text-red-600' : 'text-green-600'}`}>{message}</p>}
            </form>
        </div>
    );
};

// --- COMPONENT: ComplaintsList (Updated for Privacy & Notes) ---
const ComplaintsList = ({ complaints, isLoading, error, userRole, onUpdateStatus }) => {
    const getStatusStyle = (status) => {
        switch (status) {
            case 'New': return 'bg-red-100 text-red-800';
            case 'In Progress': return 'bg-yellow-100 text-yellow-800';
            case 'Resolved': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const handleStatusClick = (id, currentStatus, newStatus) => {
        if (currentStatus === newStatus) return;
        
        // Ask Teacher for a note
        const note = prompt(`Add a note for changing status to "${newStatus}":`, "");
        if (note !== null) { // If not cancelled
            onUpdateStatus(id, newStatus, note);
        }
    };

    if (error) return <div className="text-center text-red-600 p-8 bg-red-50 rounded-lg">{error}</div>;
    if (isLoading) return <div className="text-center p-8 text-gray-500">Loading complaints...</div>;

    return (
        <div className="p-6 bg-white shadow-xl rounded-xl w-full max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <List className="mr-2 h-6 w-6 text-indigo-500" />
                {userRole === 'teacher' ? 'Manage All Complaints' : 'My Complaints'}
            </h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {complaints.length === 0 ? (
                    <p className="text-center text-gray-500">No complaints found.</p>
                ) : (
                    complaints.map((c) => (
                        <div key={c.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:shadow-md transition">
                            {/* Header: Hall & Status */}
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-800">{c.hallName} <span className="text-gray-400">|</span> Room {c.roomNumber}</h3>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${getStatusStyle(c.status)}`}>
                                    {c.status}
                                </span>
                            </div>

                            {/* Meta Data */}
                            <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                                <span className="flex items-center bg-gray-200 px-2 py-1 rounded"><User className="w-3 h-3 mr-1"/> ID: {c.studentId}</span>
                                <span className="flex items-center bg-gray-200 px-2 py-1 rounded"><Tag className="w-3 h-3 mr-1"/> {c.category}</span>
                                <span className="flex items-center"><Clock className="w-3 h-3 mr-1"/> {formatDate(c.timestamp)}</span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-700 bg-white p-3 rounded border border-gray-100">{c.description}</p>
                            
                            {/* Teacher Note Display */}
                            {c.teacherNote && (
                                <div className="mt-3 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-gray-700">
                                    <span className="font-bold block mb-1 flex items-center"><FileText className="w-3 h-3 mr-1"/> Teacher's Note:</span>
                                    "{c.teacherNote}"
                                </div>
                            )}

                            {/* TEACHER ACTIONS */}
                            {userRole === 'teacher' && c.status !== 'Resolved' && (
                                <div className="mt-4 pt-3 border-t border-gray-200 flex space-x-3 justify-end">
                                    {c.status === 'New' && (
                                        <button onClick={() => handleStatusClick(c.id, c.status, 'In Progress')} className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded shadow">
                                            Mark In Progress
                                        </button>
                                    )}
                                    <button onClick={() => handleStatusClick(c.id, c.status, 'Resolved')} className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm rounded shadow flex items-center">
                                        <CheckCircle className="w-4 h-4 mr-1" /> Resolve & Note
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

// --- MAIN APP ---
const App = () => {
    const [complaints, setComplaints] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState(null); 
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // Fetch: Now includes Role/UserId to filter data server-side
    const fetchComplaints = async () => {
        if (!user) return; 
        setIsLoading(true);
        try {
            // Pass role and ID to API
            const response = await fetch(`${API_BASE_URL}/complaints?role=${user.role}&userId=${user.id}`);
            if (!response.ok) throw new Error('Failed to fetch');
            const data = await response.json();
            
            const formatted = data.map(c => ({
                id: c.id,
                hallName: c.hall_name,
                roomNumber: c.room_number,
                studentId: c.student_id,
                category: c.category,
                description: c.description,
                status: c.status,
                teacherNote: c.teacher_note,
                userId: c.user_id,
                timestamp: c.created_at,
            }));
            setComplaints(formatted);
        } catch (err) {
            setError('Could not load complaints.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (user) fetchComplaints();
        else setComplaints([]); // Clear data on logout
    }, [user]);

    const handleStatusUpdate = async (id, newStatus, note) => {
        // Optimistic Update
        setComplaints(prev => prev.map(c => c.id === id ? { ...c, status: newStatus, teacherNote: note } : c));
        try {
            await fetch(`${API_BASE_URL}/complaints/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, teacherNote: note })
            });
        } catch (err) {
            alert("Failed to update status on server");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-12">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>{`.font-sans { font-family: 'Inter', sans-serif; }`}</style>
            <Navbar user={user} onLoginClick={() => setIsLoginModalOpen(true)} onLogout={() => setUser(null)} />
            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={(userData) => setUser(userData)} />

            <main className="container mx-auto px-4 space-y-8">
                {!user && (
                    <div className="text-center py-10">
                        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">Hall Complaint System</h1>
                        <p className="text-gray-600 text-lg mb-6">Login to manage your hall complaints.</p>
                        <button onClick={() => setIsLoginModalOpen(true)} className="bg-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition font-semibold">Get Started</button>
                    </div>
                )}
                {user && user.role === 'student' && <ComplaintForm user={user} onComplaintSubmitted={(newC) => setComplaints([newC, ...complaints])} />}
                {user && <ComplaintsList complaints={complaints} isLoading={isLoading} error={error} userRole={user.role} onUpdateStatus={handleStatusUpdate} />}
            </main>
        </div>
    );
};

export default App;