import React from "react";
import { GetAllNotesApi } from "../../api/api";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function Note() {
  const [notes, setNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    // Fetch all notes when the component mounts
    fetchNotes();
  }, []);
  const fetchNotes = () => {
    // Call the API to get all notes
    GetAllNotesApi()
      .then((response) => {
        console.log("Notes fetched successfully:", response.data);
        setNotes(response.data.notes);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching notes:", error);
        setError("Failed to fetch notes");
        setLoading(false);
      });
  };
  const navigate = useNavigate();
  const handleViewNote = (id) => {
    // Redirect to the note detail page
    navigate(`/notes/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          My Notes
        </h1>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-4 text-lg text-gray-600">Loading your notes...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-red-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notes.length > 0 ? (
              notes.map((note) => (
                <div
                  key={note.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                    {note.title}
                  </h3>
                  {note.content && (
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                      {note.content}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    {note.createdAt && (
                      <span>
                        {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                    )}
                    <button
                      className="text-blue-600 hover:text-blue-800 font-medium"
                      onClick={() => handleViewNote(note.id)}
                    >
                      View →
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <svg
                  className="w-16 h-16 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No notes yet
                </h3>
                <p className="text-gray-500">Start creating your first note!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
