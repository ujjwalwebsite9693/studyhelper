import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader';
import Loader from '../components/Loader';
import api from '../api/axios';

const SubjectsList = () => {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Pagination & Filters
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [branch, setBranch] = useState('All');
    const [semester, setSemester] = useState('All');
    const [sort, setSort] = useState('Newest');

    useEffect(() => {
        const timer = setTimeout(() => setSearch(searchInput), 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    useEffect(() => {
        setPage(1);
    }, [search, branch, semester, sort]);

    useEffect(() => {
        const fetchSubjects = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams({
                    page,
                    limit: 12,
                    ...(search && { search }),
                    ...(branch !== 'All' && { branch }),
                    ...(semester !== 'All' && { semester }),
                    sort
                });
                const response = await api.get(`/subjects/public?${params.toString()}`);
                
                const list = response.data?.guides || response.data?.subjects || (Array.isArray(response.data) ? response.data : []);
                setSubjects(list);
                setTotalPages(response.data?.totalPages || 1);
                setLoading(false);
            } catch (err) {
                setError(err.message || 'Failed to fetch subjects');
                setLoading(false);
            }
        };
        fetchSubjects();
    }, [page, search, branch, semester, sort]);

    return (
        <div className="min-h-screen bg-[#FAF7F2] text-slate-900 font-inter">
            <PublicHeader />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-sora mb-4 text-gradient">
                        Study Guides & Subject Resources
                    </h1>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                        Comprehensive, chapter-wise study guides tailored for diploma engineering students. Master your subjects with ease.
                    </p>
                </div>

                <div className="glass rounded-xl p-4 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                placeholder="Search subjects..."
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-500/50"
                            />
                        </div>
                        <select
                            value={branch}
                            onChange={(e) => setBranch(e.target.value)}
                            className="px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-brand-500/50"
                        >
                            <option value="All">All Branches</option>
                            <option value="CSE">Computer Science (CSE)</option>
                            <option value="IT">Information Tech (IT)</option>
                        </select>
                        <select
                            value={semester}
                            onChange={(e) => setSemester(e.target.value)}
                            className="px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-brand-500/50"
                        >
                            <option value="All">All Semesters</option>
                            {[1,2,3,4,5,6].map(sem => (
                                <option key={sem} value={String(sem)}>Semester {sem}</option>
                            ))}
                        </select>
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-3 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-brand-500/50"
                        >
                            <option value="Newest">Newest</option>
                            <option value="Oldest">Oldest</option>
                            <option value="A-Z">A-Z</option>
                            <option value="Z-A">Z-A</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="py-20 flex justify-center"><Loader /></div>
                ) : error ? (
                    <div className="glass p-6 text-center text-red-400">{error}</div>
                ) : subjects.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                            {subjects.map((subject) => (
                                <div key={subject._id} className="glass rounded-2xl p-5 border-t-4 border-t-brand-600 hover:border-brand-400 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <div className="flex flex-wrap gap-1.5">
                                                <span className="bg-blue-100 text-brand-700 text-[11px] px-2.5 py-0.5 rounded-full font-semibold">
                                                    {subject.branch}
                                                </span>
                                                <span className="bg-sky-100 text-sky-700 text-[11px] px-2.5 py-0.5 rounded-full font-semibold">
                                                    Sem {subject.semester}
                                                </span>
                                            </div>
                                            {subject.subjectCode && (
                                                <span className="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                                                    {subject.subjectCode}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-base font-sora font-bold text-slate-900 leading-snug">
                                            {subject.title}
                                        </h3>
                                    </div>

                                    {subject.syllabusUrl ? (
                                        <a
                                            href={subject.syllabusUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-full py-2.5 px-3 rounded-xl btn-primary text-xs font-semibold text-center hover:opacity-90 transition shadow-sm"
                                        >
                                            📄 View Syllabus PDF ↗
                                        </a>
                                    ) : (
                                        <span className="w-full py-2.5 px-3 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium text-center border border-slate-200">
                                            Syllabus PDF Coming Soon
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                        
                        {totalPages > 1 && (
                            <div className="flex justify-between items-center glass rounded-xl p-4 mt-8">
                                <button 
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className={`px-4 py-2 rounded-lg font-medium transition ${page === 1 ? 'border border-slate-200 text-gray-500 cursor-not-allowed' : 'btn-primary text-white'}`}
                                >
                                    Previous
                                </button>
                                <span className="text-slate-600">Page {page} of {totalPages}</span>
                                <button 
                                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                    disabled={page === totalPages}
                                    className={`px-4 py-2 rounded-lg font-medium transition ${page === totalPages ? 'border border-slate-200 text-gray-500 cursor-not-allowed' : 'btn-primary text-white'}`}
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="glass rounded-xl p-12 text-center">
                        <div className="text-6xl mb-4">📚</div>
                        <h3 className="text-xl font-bold mb-2">No subjects found</h3>
                        <p className="text-slate-600">Try adjusting your search filters.</p>
                    </div>
                )}

                {/* Bottom AdSense-friendly Educational Guide Box */}
                <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="glass rounded-2xl p-6 border-t-4 border-t-brand-600">
                        <h2 className="text-lg font-bold text-slate-900 mb-2">📘 How to Use the SBTE Syllabus</h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Every SBTE Bihar Polytechnic theory paper follows a unit-wise marks distribution. Before starting any subject, download its official syllabus PDF above, mark high-weightage units, and pair them with our semester-wise Previous Year Questions (PYQs) to focus on the most frequently asked topics.
                        </p>
                    </div>
                    <div className="glass rounded-2xl p-6 border-t-4 border-t-sky-600">
                        <h2 className="text-lg font-bold text-slate-900 mb-2">🎯 Tips to Score 8.5+ CGPA</h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Practice all 20-mark objective questions from past papers, draw neat labeled diagrams in long-answer questions, and complete your term-work and lab practicals on time. Regular revision of core CSE &amp; IT subjects builds a strong foundation for both semester exams and technical placements.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default SubjectsList;
