import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { HiOutlineSparkles } from "react-icons/hi2";
import { FiArrowRight } from "react-icons/fi";
import { getAllRecommendations } from "../../../services/operations/recommendationAPI";

export default function RecommendationsPanel() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const data = await getAllRecommendations(token);
      setRecommendations(data || []);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6">
        <div className="text-richblack-5">Loading recommendations...</div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6">
        <div className="flex items-center gap-3 mb-4">
          <HiOutlineSparkles className="text-2xl text-yellow-50" />
          <h2 className="text-xl font-semibold text-richblack-5">
            Personalized Recommendations
          </h2>
        </div>
        <p className="text-richblack-300 text-sm mb-2">
          Generate personalized learning materials based on your performance in AI quizzes and course progress.
        </p>
        <p className="text-richblack-400 text-xs mb-4">
          Navigate to a course and click "AI Recommendations" in the sidebar to generate recommendations for that course.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <HiOutlineSparkles className="text-2xl text-yellow-50" />
          <h2 className="text-xl font-semibold text-richblack-5">
            Your Recommendations
          </h2>
        </div>
      </div>

      <div className="space-y-3">
        {recommendations.slice(0, 3).map((rec) => (
          <div
            key={rec._id}
            className="bg-richblack-700 rounded-lg p-4 hover:bg-richblack-600 transition-all cursor-pointer"
            onClick={() =>
              navigate(`/view-course/${rec.courseId._id}/recommendations`)
            }
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-richblack-5 font-medium mb-1">
                  {rec.courseId.courseName}
                </h3>
                <p className="text-sm text-richblack-400">
                  {rec.materials?.length || 0} recommended materials
                </p>
                {rec.performanceAnalysis && (
                  <p className="text-xs text-richblack-500 mt-1">
                    Score:{" "}
                    {rec.performanceAnalysis.overallScore?.toFixed(1) || 0}% •
                    Progress:{" "}
                    {rec.performanceAnalysis.progressPercentage || 0}%
                  </p>
                )}
              </div>
              <FiArrowRight className="text-richblack-400" />
            </div>
          </div>
        ))}
      </div>

      {recommendations.length > 3 && (
        <button
          onClick={() => navigate("/dashboard/recommendations")}
          className="mt-4 text-sm text-yellow-50 hover:text-yellow-200 font-medium"
        >
          View All Recommendations →
        </button>
      )}
    </div>
  );
}
