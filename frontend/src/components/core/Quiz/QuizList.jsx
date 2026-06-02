import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { FiClock, FiAward, FiPlay } from "react-icons/fi";
import { generateQuiz, getQuizzesForCourse } from "../../../services/operations/quizAPI";
import IconBtn from "../../common/IconBtn";
import GenerateQuizModal from "./GenerateQuizModal";
import QuizCard from "./QuizCard";

export default function QuizList() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    if (!courseId) {
      navigate('/dashboard/enrolled-courses');
      return;
    }
    fetchQuizzes();
  }, [courseId, navigate]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const data = await getQuizzesForCourse(token, courseId);
      setQuizzes(data || []);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async (quizData) => {
    try {
      await generateQuiz(token, courseId, quizData);
      setShowGenerateModal(false);
      fetchQuizzes(); // Refresh the list
    } catch (error) {
      console.error("Error generating quiz:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-richblack-5 text-xl">Loading quizzes...</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-boogaloo text-richblack-5">AI Quizzes</h1>
        <IconBtn
          text="Generate Quiz with AI"
          onclick={() => setShowGenerateModal(true)}
        >
          <FiPlay />
        </IconBtn>
      </div>

      {quizzes.length === 0 ? (
        <div className="text-center py-12 bg-richblack-800 rounded-lg border border-richblack-700">
          <p className="text-richblack-300 text-lg mb-4">
            No AI quizzes available for this course yet.
          </p>
          <p className="text-richblack-400 text-sm">
            Click "Generate Quiz with AI" to create a quiz based on course content.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz._id}
              quiz={quiz}
              onTakeQuiz={() => navigate(`/quiz/${quiz._id}`)}
            />
          ))}
        </div>
      )}

      {showGenerateModal && (
        <GenerateQuizModal
          onClose={() => setShowGenerateModal(false)}
          onGenerate={handleGenerateQuiz}
        />
      )}
    </div>
  );
}

