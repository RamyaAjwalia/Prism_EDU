import { FiCheckCircle, FiXCircle, FiAward, FiClock } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import IconBtn from "../../common/IconBtn";

export default function QuizResults({ results, quiz }) {
  const navigate = useNavigate();
  const attempt = results.attempt;
  const detailedResults = results.results;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-50 mb-4">
            <FiAward className="text-4xl text-richblack-900" />
          </div>
          <h1 className="text-3xl font-boogaloo text-richblack-5 mb-2">
            AI Quiz Results
          </h1>
          <p className="text-richblack-300">{quiz?.title}</p>
        </div>

        {/* Score Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-richblack-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-50 mb-2">
              {attempt.percentage}%
            </div>
            <div className="text-richblack-300 text-sm">Score</div>
          </div>
          <div className="bg-richblack-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-50 mb-2">
              {attempt.score}/{attempt.totalMarks}
            </div>
            <div className="text-richblack-300 text-sm">Correct Answers</div>
          </div>
          <div className="bg-richblack-700 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-50 mb-2 flex items-center justify-center gap-2">
              <FiClock />
              {formatTime(attempt.timeTaken || 0)}
            </div>
            <div className="text-richblack-300 text-sm">Time Taken</div>
          </div>
        </div>

        {/* Pass/Fail Status */}
        <div
          className={`rounded-lg p-4 mb-8 text-center ${
            attempt.passed
              ? "bg-green-900/30 border border-green-500"
              : "bg-red-900/30 border border-red-500"
          }`}
        >
          <p className="text-xl font-semibold text-richblack-5">
            {attempt.passed ? (
              <span className="text-green-400">✓ Passed</span>
            ) : (
              <span className="text-red-400">✗ Not Passed</span>
            )}
          </p>
          <p className="text-richblack-300 text-sm mt-1">
            Passing marks: {quiz?.passingMarks || 50}%
          </p>
        </div>

        {/* Detailed Results */}
        <div className="space-y-6 mb-6">
          <h2 className="text-2xl font-semibold text-richblack-5">
            Question Review
          </h2>
          {detailedResults?.map((result, index) => (
            <div
              key={index}
              className={`rounded-lg p-5 border-2 ${
                result.isCorrect
                  ? "bg-green-900/20 border-green-500"
                  : "bg-red-900/20 border-red-500"
              }`}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0">
                  {result.isCorrect ? (
                    <FiCheckCircle className="text-2xl text-green-400" />
                  ) : (
                    <FiXCircle className="text-2xl text-red-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-richblack-5 text-lg font-medium mb-3">
                    {result.question}
                  </p>
                  <div className="space-y-2">
                    {result.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`p-2 rounded ${
                          optionIndex === result.correctAnswer
                            ? "bg-green-500/30 text-green-200 border border-green-500"
                            : optionIndex === result.selectedAnswer &&
                              !result.isCorrect
                            ? "bg-red-500/30 text-red-200 border border-red-500"
                            : "bg-richblack-700 text-richblack-300"
                        }`}
                      >
                        <span className="font-medium">
                          {String.fromCharCode(65 + optionIndex)}.{" "}
                        </span>
                        {option}
                        {optionIndex === result.correctAnswer && (
                          <span className="ml-2 text-green-400">✓ Correct</span>
                        )}
                        {optionIndex === result.selectedAnswer &&
                          !result.isCorrect && (
                            <span className="ml-2 text-red-400">✗ Your Answer</span>
                          )}
                      </div>
                    ))}
                  </div>
                  {result.explanation && (
                    <div className="mt-4 p-3 bg-richblack-700 rounded border border-richblack-600">
                      <p className="text-sm font-medium text-yellow-50 mb-1">
                        Explanation:
                      </p>
                      <p className="text-sm text-richblack-300">
                        {result.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-4 pt-4 border-t border-richblack-600">
          <IconBtn
            text="Back to AI Quizzes"
            onclick={() => navigate(-1)}
            outline
          />
          <IconBtn
            text="Retake Quiz"
            onclick={() => window.location.reload()}
          />
        </div>
      </div>
    </div>
  );
}

