import { FiClock, FiAward, FiPlay, FiCheckCircle } from "react-icons/fi";
import IconBtn from "../../common/IconBtn";

export default function QuizCard({ quiz, onTakeQuiz }) {
  const bestScore = quiz.bestScore;
  const attemptsCount = quiz.attemptsCount || 0;
  const hasAttempted = attemptsCount > 0;

  return (
    <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6 hover:border-yellow-50 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-semibold text-richblack-5">{quiz.title}</h3>
        {hasAttempted && bestScore !== null && (
          <div className="flex items-center gap-1 text-yellow-50">
            <FiAward className="text-lg" />
            <span className="text-sm font-medium">{bestScore}%</span>
          </div>
        )}
      </div>

      {quiz.description && (
        <p className="text-richblack-300 text-sm mb-4 line-clamp-2">
          {quiz.description}
        </p>
      )}

      <div className="flex items-center gap-4 mb-4 text-sm text-richblack-400">
        <div className="flex items-center gap-2">
          <FiClock className="text-base" />
          <span>{quiz.timeLimit || 30} min</span>
        </div>
        <div className="flex items-center gap-2">
          <span>{quiz.questions?.length || 0} questions</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-richblack-400">
          {attemptsCount > 0 ? (
            <span>{attemptsCount} attempt{attemptsCount > 1 ? "s" : ""}</span>
          ) : (
            <span>Not attempted</span>
          )}
        </div>
        <IconBtn
          text={hasAttempted ? "Retake Quiz" : "Take Quiz"}
          onclick={onTakeQuiz}
          outline={hasAttempted}
        >
          <FiPlay />
        </IconBtn>
      </div>
    </div>
  );
}

