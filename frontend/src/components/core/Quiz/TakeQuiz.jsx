import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { getQuizDetails, submitQuizAttempt } from "../../../services/operations/quizAPI";
import IconBtn from "../../common/IconBtn";
import QuizResults from "./QuizResults";

export default function TakeQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    fetchQuiz();
  }, [quizId]);

  useEffect(() => {
    if (quiz && !submitted) {
      const timeLimit = (quiz.timeLimit || 30) * 60; // Convert to seconds
      setTimeRemaining(timeLimit);
      setStartTime(Date.now());

      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [quiz, submitted]);

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      const data = await getQuizDetails(token, quizId);
      setQuiz(data);
    } catch (error) {
      console.error("Error fetching quiz:", error);
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleAutoSubmit = async () => {
    if (submitted) return;
    await handleSubmit();
  };

  const handleSubmit = async () => {
    if (submitted) return;

    try {
      const timeTaken = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
      const answersArray = Object.entries(answers).map(([questionIndex, selectedAnswer]) => ({
        questionIndex: parseInt(questionIndex),
        selectedAnswer: parseInt(selectedAnswer),
      }));

      const data = await submitQuizAttempt(token, quizId, answersArray, timeTaken);
      setResults(data);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting quiz:", error);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-richblack-5 text-xl">Loading quiz...</div>
      </div>
    );
  }

  if (submitted && results) {
    return <QuizResults results={results} quiz={quiz} />;
  }

  if (!quiz) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-boogaloo text-richblack-5 mb-2">{quiz.title}</h1>
            {quiz.description && (
              <p className="text-richblack-300">{quiz.description}</p>
            )}
          </div>
          <div className="flex items-center gap-2 bg-yellow-50 text-richblack-900 px-4 py-2 rounded-lg font-semibold">
            <FiClock className="text-xl" />
            <span>{formatTime(timeRemaining)}</span>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-6">
          {quiz.questions?.map((question, questionIndex) => (
            <div
              key={questionIndex}
              className="bg-richblack-700 rounded-lg p-5 border border-richblack-600"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="bg-yellow-50 text-richblack-900 font-semibold px-3 py-1 rounded">
                  Q{questionIndex + 1}
                </span>
                <p className="text-richblack-5 text-lg flex-1">{question.question}</p>
              </div>

              <div className="space-y-3">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      answers[questionIndex] === optionIndex
                        ? "bg-yellow-50 text-richblack-900 border-2 border-yellow-50"
                        : "bg-richblack-600 text-richblack-200 hover:bg-richblack-500 border-2 border-transparent"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      value={optionIndex}
                      checked={answers[questionIndex] === optionIndex}
                      onChange={() => handleAnswerChange(questionIndex, optionIndex)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    <span className="flex-1">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-between pt-4 border-t border-richblack-600">
          <p className="text-richblack-400 text-sm">
            {Object.keys(answers).length} of {quiz.questions?.length} questions answered
          </p>
          <IconBtn
            text="Submit Quiz"
            onclick={handleSubmit}
            disabled={submitted}
          />
        </div>
      </div>
    </div>
  );
}

