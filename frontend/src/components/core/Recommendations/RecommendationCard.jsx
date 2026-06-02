import { FiExternalLink } from "react-icons/fi";

export default function RecommendationCard({ material, index, getMaterialIcon, getPriorityColor }) {
  const priorityLabels = {
    1: 'High Priority',
    2: 'Medium Priority',
    3: 'Low Priority',
  };

  return (
    <div className="bg-richblack-800 rounded-lg border border-richblack-700 p-5 hover:border-yellow-50 transition-all duration-300">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-richblack-700 flex items-center justify-center text-yellow-50">
          {getMaterialIcon(material.type)}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-richblack-5">
                  {material.title}
                </h3>
                <span
                  className={`text-xs px-2 py-1 rounded border ${getPriorityColor(material.priority)}`}
                >
                  {priorityLabels[material.priority] || 'Medium Priority'}
                </span>
              </div>
              {material.topic && (
                <p className="text-sm text-richblack-400 mb-2">
                  Topic: {material.topic}
                </p>
              )}
            </div>
          </div>

          <p className="text-richblack-300 mb-3 leading-relaxed">
            {material.description}
          </p>

          {material.url && (
            <a
              href={material.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-yellow-50 hover:text-yellow-200 text-sm font-medium"
            >
              <span>View Resource</span>
              <FiExternalLink className="text-sm" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

