"use client";

import { useEffect, useState } from "react";

interface Issue {
  id: string;
  image_url: string;
  latitude: number;
  longitude: number;
  category: string;
  severity: number;
  description: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIssues = async () => {
    try {
      // Use your backend URL here
      const res = await fetch("http://localhost:8000/api/issues");
      const data = await res.json();
      setIssues(data);
    } catch (error) {
      console.error("Failed to fetch issues", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const markResolved = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:8000/api/issues/${id}`, {
        method: "PATCH",
      });
      if (res.ok) {
        // Update local state immediately for snappy UX
        setIssues(issues.map(issue => 
          issue.id === id ? { ...issue, status: "resolved" } : issue
        ));
      }
    } catch (error) {
      console.error("Failed to update issue", error);
    }
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return "bg-red-100 text-red-800 border-red-200";
    if (severity >= 5) return "bg-orange-100 text-orange-800 border-orange-200";
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Civic Issue Admin Dashboard</h1>
        
        {loading ? (
          <div className="flex justify-center mt-32">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {issues.map((issue) => (
              <div key={issue.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col border border-gray-100 hover:shadow-lg transition">
                <img 
                  src={issue.image_url} 
                  alt={issue.category} 
                  className="w-full h-48 object-cover bg-gray-100"
                  onError={(e) => {
                    // Fallback in case mock images don't load
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${issue.category}&background=random&size=400`;
                  }}
                />
                <div className="p-5 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-lg font-bold text-gray-800 leading-tight">{issue.category}</h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getSeverityColor(issue.severity)}`}>
                      Severity {issue.severity}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">{issue.description}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 mb-4 space-y-1">
                    <div className="flex justify-between">
                      <span className="font-medium">Location:</span> 
                      <span>{issue.latitude.toFixed(4)}, {issue.longitude.toFixed(4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Reported:</span> 
                      <span>{new Date(issue.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                      <span className="font-medium">Status:</span> 
                      <span className={`font-bold px-2 py-0.5 rounded ${issue.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-700'}`}>
                        {issue.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  {issue.status === "pending" ? (
                    <button
                      onClick={() => markResolved(issue.id)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 shadow-sm"
                    >
                      Mark as Resolved
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-50 text-green-700 font-medium py-2.5 px-4 rounded-lg border border-green-200 cursor-default"
                    >
                      ✓ Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            {issues.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <h3 className="text-lg font-medium text-gray-900">No issues reported</h3>
                <p className="text-gray-500 mt-1">When citizens report issues, they will appear here.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
