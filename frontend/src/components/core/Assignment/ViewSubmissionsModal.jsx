import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import { FiDownload, FiEdit } from "react-icons/fi";
import { getAssignmentSubmissions, gradeSubmission } from "../../../services/operations/assignmentAPI";

export default function ViewSubmissionsModal({ assignment, onClose }) {
  const { token } = useSelector((state) => state.auth);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSubmission, setEditingSubmission] = useState(null);
  const [marks, setMarks] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetchSubmissions();
  }, [assignment._id]);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const data = await getAssignmentSubmissions(token, assignment._id);
      setSubmissions(data || []);
    } catch (error) {
      console.error("Error fetching submissions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGradeSubmission = async (submissionId) => {
    try {
      const marksValue = marks === "" ? null : parseFloat(marks);
      await gradeSubmission(token, submissionId, marksValue, feedback);
      setEditingSubmission(null);
      setMarks("");
      setFeedback("");
      fetchSubmissions();
    } catch (error) {
      console.error("Error grading submission:", error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">
      <div className="my-10 w-11/12 max-w-4xl rounded-lg border border-richblack-400 bg-richblack-800 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5 sticky top-0 z-10">
          <div>
            <p className="text-xl font-semibold text-richblack-5">Submissions</p>
            <p className="text-sm text-richblack-400 mt-1">{assignment.title}</p>
          </div>
          <button onClick={onClose}>
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-8 text-richblack-5">Loading submissions...</div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-8 text-richblack-400">
              No submissions yet for this assignment.
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.map((submission) => (
                <div
                  key={submission._id}
                  className="bg-richblack-700 rounded-lg border border-richblack-600 p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-richblack-5">
                        {submission.student?.firstName} {submission.student?.lastName}
                      </h3>
                      <p className="text-sm text-richblack-400">
                        {submission.student?.email}
                      </p>
                      <p className="text-sm text-richblack-400 mt-1">
                        Submitted: {formatDate(submission.submittedAt)}
                      </p>
                    </div>
                    {submission.marks !== null && (
                      <div className="text-right">
                        <p className="text-lg font-semibold text-yellow-50">
                          {submission.marks} / {assignment.maxMarks}
                        </p>
                        <p className="text-sm text-richblack-400">
                          {((submission.marks / assignment.maxMarks) * 100).toFixed(1)}%
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <a
                      href={submission.submissionFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-yellow-50 hover:text-yellow-200 transition-colors"
                    >
                      <FiDownload />
                      <span>Download Submission</span>
                    </a>
                  </div>

                  {editingSubmission === submission._id ? (
                    <div className="mt-4 space-y-3 bg-richblack-800 p-4 rounded-lg">
                      <div>
                        <label className="text-sm text-richblack-5 mb-1 block">
                          Marks (out of {assignment.maxMarks})
                        </label>
                        <input
                          type="number"
                          value={marks}
                          onChange={(e) => setMarks(e.target.value)}
                          min="0"
                          max={assignment.maxMarks}
                          className="w-full rounded-md bg-richblack-700 p-2 text-richblack-5 border border-richblack-600"
                          placeholder="Enter marks"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-richblack-5 mb-1 block">
                          Feedback
                        </label>
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          rows={3}
                          className="w-full rounded-md bg-richblack-700 p-2 text-richblack-5 border border-richblack-600"
                          placeholder="Enter feedback"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleGradeSubmission(submission._id)}
                          className="px-4 py-2 rounded-md bg-yellow-50 text-richblack-900 hover:bg-yellow-100"
                        >
                          Save Grade
                        </button>
                        <button
                          onClick={() => {
                            setEditingSubmission(null);
                            setMarks("");
                            setFeedback("");
                          }}
                          className="px-4 py-2 rounded-md bg-richblack-600 text-richblack-5 hover:bg-richblack-500"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3">
                      {submission.marks !== null ? (
                        <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                          <p className="text-green-400 font-semibold mb-1">
                            Graded: {submission.marks} / {assignment.maxMarks}
                          </p>
                          {submission.feedback && (
                            <p className="text-richblack-300 text-sm">
                              Feedback: {submission.feedback}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3">
                          <p className="text-yellow-400 font-semibold mb-2">Not Graded</p>
                        </div>
                      )}
                      <button
                        onClick={() => {
                          setEditingSubmission(submission._id);
                          setMarks(submission.marks !== null ? submission.marks.toString() : "");
                          setFeedback(submission.feedback || "");
                        }}
                        className="mt-2 flex items-center gap-2 px-3 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                      >
                        <FiEdit />
                        <span>{submission.marks !== null ? "Edit Grade" : "Grade Submission"}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
