// frontend/src/components/core/Recommendations/RecommendationsList.jsx
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { HiOutlineSparkles } from "react-icons/hi2";
import { getRecommendations, generateRecommendations } from "../../../services/operations/recommendationAPI";
import IconBtn from "../../common/IconBtn";
import RecommendationCard from "./RecommendationCard";
import Loading from "../../common/Loading";

export default function RecommendationsList() {
    const { courseId } = useParams();
    const { token } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    
    const [recommendations, setRecommendations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        if (!courseId) {
            navigate('/dashboard/enrolled-courses');
            return;
        }
        fetchRecommendations();
    }, [courseId, navigate]);

    const fetchRecommendations = async () => {
        try {
            setLoading(true);
            const data = await getRecommendations(token, courseId);
            setRecommendations(data);
        } catch (error) {
            console.error("Error fetching recommendations:", error);
            setRecommendations(null);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateRecommendations = async () => {
        try {
            setGenerating(true);
            await generateRecommendations(token, courseId);
            // Refresh recommendations after generation
            await fetchRecommendations();
        } catch (error) {
            console.error("Error generating recommendations:", error);
        } finally {
            setGenerating(false);
        }
    };

    const getMaterialIcon = (type) => {
        const icons = {
            reading: "📖",
            video: "🎥",
            practice: "✏️",
            review: "🔍",
            exercise: "💪",
            resource: "📚",
        };
        return icons[type] || "📄";
    };

    const getPriorityColor = (priority) => {
        const colors = {
            1: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
            2: "bg-blue-500/20 text-blue-400 border-blue-500/30",
            3: "bg-green-500/20 text-green-400 border-green-500/30",
        };
        return colors[priority] || colors[2];
    };

    if (loading) {
        return <Loading />;
    }

    if (!recommendations || !recommendations.materials || recommendations.materials.length === 0) {
        return (
            <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-8">
                <div className="flex items-center gap-3 mb-4">
                    <HiOutlineSparkles className="text-3xl text-yellow-50" />
                    <h1 className="text-3xl font-boogaloo text-richblack-5">
                        AI Recommendations
                    </h1>
                </div>
                <p className="text-richblack-300 mb-2">
                    Generate personalized learning materials based on your performance in AI quizzes and course progress.
                </p>
                <p className="text-richblack-400 text-sm mb-6">
                    The AI will analyze your quiz scores, wrong answers, and course progress to suggest specific topics you should review.
                </p>
                <IconBtn
                    text={generating ? "Generating Recommendations..." : "Generate Recommendations"}
                    onclick={handleGenerateRecommendations}
                    disabled={generating}
                    customClasses="w-full sm:w-auto"
                />
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <HiOutlineSparkles className="text-3xl text-yellow-50" />
                    <h1 className="text-3xl font-boogaloo text-richblack-5">
                        AI Recommendations
                    </h1>
                </div>
                <IconBtn
                    text={generating ? "Regenerating..." : "Regenerate"}
                    onclick={handleGenerateRecommendations}
                    disabled={generating}
                    customClasses="bg-yellow-50 text-richblack-900 hover:bg-yellow-100"
                />
            </div>

            {recommendations.performanceAnalysis && (
                <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-6 mb-6">
                    <h2 className="text-xl font-semibold text-richblack-5 mb-4">
                        Performance Analysis
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="bg-richblack-700 rounded-lg p-4">
                            <p className="text-sm text-richblack-400 mb-1">Overall Score</p>
                            <p className="text-2xl font-bold text-yellow-50">
                                {recommendations.performanceAnalysis.overallScore?.toFixed(1) || 0}%
                            </p>
                        </div>
                        <div className="bg-richblack-700 rounded-lg p-4">
                            <p className="text-sm text-richblack-400 mb-1">Course Progress</p>
                            <p className="text-2xl font-bold text-yellow-50">
                                {recommendations.performanceAnalysis.progressPercentage || 0}%
                            </p>
                        </div>
                        <div className="bg-richblack-700 rounded-lg p-4">
                            <p className="text-sm text-richblack-400 mb-1">Materials</p>
                            <p className="text-2xl font-bold text-yellow-50">
                                {recommendations.materials?.length || 0}
                            </p>
                        </div>
                    </div>
                    {recommendations.performanceAnalysis.recommendations && (
                        <p className="text-richblack-300 text-sm">
                            {recommendations.performanceAnalysis.recommendations}
                        </p>
                    )}
                </div>
            )}

            <div className="space-y-4">
                {recommendations.materials.map((material, index) => (
                    <RecommendationCard
                        key={index}
                        material={material}
                        index={index}
                        getMaterialIcon={getMaterialIcon}
                        getPriorityColor={getPriorityColor}
                    />
                ))}
            </div>
        </div>
    );
}
