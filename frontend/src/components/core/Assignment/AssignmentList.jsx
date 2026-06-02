import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { FiFileText, FiUpload, FiCalendar, FiDownload, FiAward, FiUsers, FiTrash2 } from "react-icons/fi";
import { getCourseAssignments, deleteAssignment } from "../../../services/operations/assignmentAPI";
import IconBtn from "../../common/IconBtn";
import CreateAssignmentModal from "./CreateAssignmentModal";
import SubmitAssignmentModal from "./SubmitAssignmentModal";
import ViewSubmissionsModal from "./ViewSubmissionsModal";
import { ACCOUNT_TYPE } from "../../../utils/constants";

export default function AssignmentList() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showSubmissionsModal, setShowSubmissionsModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    if (!courseId) {
      if (user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN) {
        navigate('/dashboard/my-courses');
      } else {
        navigate('/dashboard/enrolled-courses');
      }
      return;
    }
    if (token && courseId) {
      fetchAssignments();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, token]);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const data = await getCourseAssignments(token, courseId);
      setAssignments(data || []);
    } catch (error) {
      console.error("Error fetching assignments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAssignment = () => {
    setShowCreateModal(true);
  };

  const handleSubmitAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  const handleViewSubmissions = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmissionsModal(true);
  };

  const handleDeleteAssignment = async (assignmentId) => {
    if (window.confirm("Are you sure you want to delete this assignment? All submissions will also be deleted.")) {
      try {
        await deleteAssignment(token, assignmentId);
        fetchAssignments();
      } catch (error) {
        console.error("Error deleting assignment:", error);
      }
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

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-richblack-5 text-xl">Loading assignments...</div>
      </div>
    );
  }

  const isInstructor = user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-boogaloo text-richblack-5">Assignments</h1>
        {isInstructor && (
          <IconBtn
            text="Create Assignment"
            onclick={handleCreateAssignment}
          >
            <FiFileText />
          </IconBtn>
        )}
      </div>

      {assignments.length === 0 ? (
        <div className="text-center py-12 bg-richblack-800 rounded-lg border border-richblack-700">
          <p className="text-richblack-300 text-lg mb-4">
            No assignments available for this course yet.
          </p>
          {isInstructor && (
            <p className="text-richblack-400 text-sm">
              Click "Create Assignment" to add a new assignment.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div
              key={assignment._id}
              className="bg-richblack-800 rounded-lg border border-richblack-700 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-richblack-5 mb-2">
                    {assignment.title}
                  </h3>
                  {assignment.description && (
                    <p className="text-richblack-300 mb-3">
                      {assignment.description}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm text-richblack-400">
                    <div className="flex items-center gap-2">
                      <FiCalendar />
                      <span>Due: {formatDate(assignment.dueDate)}</span>
                      {isOverdue(assignment.dueDate) && (
                        <span className="text-pink-200 font-semibold">(Overdue)</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <FiAward />
                      <span>Max Marks: {assignment.maxMarks}</span>
                    </div>
                  </div>
                </div>
              </div>

              {assignment.assignmentFile && (
                <div className="mb-4">
                  <a
                    href={assignment.assignmentFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-yellow-50 hover:text-yellow-200 transition-colors"
                  >
                    <FiDownload />
                    <span>Download Assignment File</span>
                  </a>
                </div>
              )}

              {isInstructor ? (
                <div className="mt-4 flex gap-3">
                  <IconBtn
                    text="View Submissions"
                    onclick={() => handleViewSubmissions(assignment)}
                    customClasses="bg-blue-50 text-richblack-900 hover:bg-blue-100"
                  >
                    <FiUsers />
                  </IconBtn>
                  <button
                    onClick={() => handleDeleteAssignment(assignment._id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-md bg-pink-500 text-white hover:bg-pink-600 transition-colors"
                  >
                    <FiTrash2 />
                    <span>Delete</span>
                  </button>
                </div>
              ) : (
                <div className="mt-4">
                  {assignment.submission ? (
                    <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4">
                      <p className="text-yellow-400 font-semibold mb-2">
                        ✓ Submitted on {formatDate(assignment.submission.submittedAt)}
                      </p>
                      {assignment.submission.marks !== null && (
                        <p className="text-yellow-300">
                          Marks: {assignment.submission.marks} / {assignment.maxMarks}
                        </p>
                      )}
                      {assignment.submission.feedback && (
                        <p className="text-yellow-200 mt-2">
                          Feedback: {assignment.submission.feedback}
                        </p>
                      )}
                    </div>
                  ) : (
                    <IconBtn
                      text={isOverdue(assignment.dueDate) ? "Submit (Late)" : "Submit Assignment"}
                      onclick={() => handleSubmitAssignment(assignment)}
                      disabled={isOverdue(assignment.dueDate)}
                    >
                      <FiUpload />
                    </IconBtn>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreateAssignmentModal
          courseId={courseId}
          onClose={() => {
            setShowCreateModal(false);
            fetchAssignments();
          }}
        />
      )}

      {showSubmitModal && selectedAssignment && (
        <SubmitAssignmentModal
          assignment={selectedAssignment}
          onClose={() => {
            setShowSubmitModal(false);
            setSelectedAssignment(null);
            fetchAssignments();
          }}
        />
      )}

      {showSubmissionsModal && selectedAssignment && (
        <ViewSubmissionsModal
          assignment={selectedAssignment}
          onClose={() => {
            setShowSubmissionsModal(false);
            setSelectedAssignment(null);
            fetchAssignments();
          }}
        />
      )}
    </div>
  );
}
