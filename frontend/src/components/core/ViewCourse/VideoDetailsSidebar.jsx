import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { setCourseViewSidebar } from "../../../slices/sidebarSlice";
import { ACCOUNT_TYPE } from "../../../utils/constants";

import { BsChevronDown } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import { FiBookOpen, FiFileText } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";
import { HiMenuAlt1 } from "react-icons/hi";

export default function VideoDetailsSidebar() {
  const [activeStatus, setActiveStatus] = useState(""); // current section id
  const [videoBarActive, setVideoBarActive] = useState(""); // current subSection id
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { sectionId, subSectionId } = useParams();
  const {
    courseSectionData,
    courseEntireData,
    totalNoOfLectures,
    completedLectures,
  } = useSelector((state) => state.viewCourse);
  
  const { user } = useSelector((state) => state.profile);
  const { courseViewSidebar } = useSelector((state) => state.sidebar);
  
  // Determine redirect path based on user type
  const getRedirectPath = () => {
    return (user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN)
      ? '/dashboard/my-courses'
      : '/dashboard/enrolled-courses';
  };

  // Redirect to dashboard if course data is not available
  useEffect(() => {
    const redirectPath = getRedirectPath();
    if (!courseEntireData || !courseEntireData._id) {
      navigate(redirectPath);
      return;
    }
    if (!courseSectionData || courseSectionData.length === 0) {
      navigate(redirectPath);
      return;
    }
  }, [courseEntireData, courseSectionData, navigate, user]);

  // set which section - subSection is selected
  useEffect(() => {
    (() => {
      if (!courseSectionData || !courseSectionData.length) return;
      if (!courseEntireData || !courseEntireData._id) return;
      
      const currentSectionIndx = courseSectionData.findIndex(
        (data) => data._id === sectionId
      );
      const currentSubSectionIndx = courseSectionData?.[
        currentSectionIndx
      ]?.subSection.findIndex((data) => data._id === subSectionId);
      const activeSubSectionId =
        courseSectionData[currentSectionIndx]?.subSection?.[
          currentSubSectionIndx
        ]?._id;
      setActiveStatus(courseSectionData?.[currentSectionIndx]?._id);
      setVideoBarActive(activeSubSectionId);
    })();
  }, [courseSectionData, courseEntireData, location.pathname, sectionId, subSectionId]);

  // Don't render if course data is not available
  if (!courseEntireData || !courseEntireData._id || !courseSectionData || courseSectionData.length === 0) {
    return null;
  }

  return (
    <>
      <div className="flex h-[calc(100vh-3.5rem)] w-[320px] max-w-[350px] flex-col border-r-[1px] border-r-richblack-700 bg-richblack-800">
        {/* Header */}
        <div className="mx-5 flex flex-col items-start justify-between gap-2 gap-y-4 border-b border-richblack-600 py-5 text-lg font-bold text-richblack-25">
          <div className="flex w-full items-center justify-between ">
            {/* Sidebar toggle (mobile) */}
            <div
              className="sm:hidden text-white cursor-pointer"
              onClick={() =>
                dispatch(setCourseViewSidebar(!courseViewSidebar))
              }
            >
              {courseViewSidebar ? (
                <IoMdClose size={33} />
              ) : (
                <HiMenuAlt1 size={33} />
              )}
            </div>

            {/* Go back button */}
            <button
              onClick={() => navigate(getRedirectPath())}
              className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-richblack-100 p-1 text-richblack-700 hover:scale-90"
              title="Back"
            >
              <IoIosArrowBack size={30} />
            </button>
          </div>

          {/* Course Info */}
          <div className="flex flex-col">
            <p>{courseEntireData?.courseName || 'Course'}</p>
            <p className="text-sm font-semibold text-richblack-500">
              {completedLectures?.length || 0} / {totalNoOfLectures || 0}
            </p>
          </div>
        </div>

        {/* Quizzes Link */}
        <div className="mx-5 mb-2">
          <button
            onClick={() => {
              navigate(`/view-course/${courseEntireData?._id}/quizzes`);
              courseViewSidebar && window.innerWidth <= 640
                ? dispatch(setCourseViewSidebar(false))
                : null;
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location.pathname.includes("/quizzes")
                ? "bg-yellow-200 text-richblack-800 font-semibold"
                : "bg-richblack-700 text-richblack-5 hover:bg-richblack-600"
              }`}
          >
            <FiBookOpen className="text-lg" />
            <span className="font-medium">AI Quizzes</span>
          </button>
        </div>

        {/* Assignments Link */}
        <div className="mx-5 mb-2">
          <button
            onClick={() => {
              navigate(`/view-course/${courseEntireData?._id}/assignments`);
              courseViewSidebar && window.innerWidth <= 640
                ? dispatch(setCourseViewSidebar(false))
                : null;
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location.pathname.includes("/assignments")
                ? "bg-yellow-200 text-richblack-800 font-semibold"
                : "bg-richblack-700 text-richblack-5 hover:bg-richblack-600"
              }`}
          >
            <FiFileText className="text-lg" />
            <span className="font-medium">Assignments</span>
          </button>
        </div>

        {/* AI Recommendations Link - Only for Students */}
        {(user?.accountType === ACCOUNT_TYPE.STUDENT) && (
          <div className="mx-5 mb-2">
            <button
              onClick={() => {
                navigate(`/view-course/${courseEntireData?._id}/recommendations`);
                courseViewSidebar && window.innerWidth <= 640
                  ? dispatch(setCourseViewSidebar(false))
                  : null;
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location.pathname.includes("/recommendations")
                  ? "bg-yellow-200 text-richblack-800 font-semibold"
                  : "bg-richblack-700 text-richblack-5 hover:bg-richblack-600"
                }`}
            >
              <HiOutlineSparkles className="text-lg" />
              <span className="font-medium">AI Recommendations</span>
            </button>
          </div>
        )}

        {/* Render all sections and sub-sections */}
        <div className="h-[calc(100vh - 5rem)] overflow-y-auto">
          {courseSectionData && courseSectionData.length > 0 ? courseSectionData.map((section, index) => (
            <div
              className="mt-2 cursor-pointer text-sm text-richblack-5"
              onClick={() => setActiveStatus(section?._id)}
              key={index}
            >
              {/* Section Header */}
              <div className="flex justify-between bg-richblack-700 px-5 py-4">
                <div className="w-[70%] font-semibold">
                  {section?.sectionName}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-medium">
                    Lesson {section?.subSection.length}
                  </span>
                  <span
                    className={`${activeStatus === section?._id
                        ? "rotate-0 transition-all duration-500"
                        : "rotate-180"
                      }`}
                  >
                    <BsChevronDown />
                  </span>
                </div>
              </div>

              {/* Sub-Sections */}
              {activeStatus === section?._id && (
                <div className="transition-[height] duration-500 ease-in-out">
                  {section.subSection.map((topic, i) => (
                    <div
                      className={`flex gap-3 px-5 py-2 ${videoBarActive === topic._id
                          ? "bg-yellow-200 font-semibold text-richblack-800"
                          : "hover:bg-richblack-900"
                        }`}
                      key={i}
                      onClick={() => {
                        navigate(
                          `/view-course/${courseEntireData?._id}/section/${section?._id}/sub-section/${topic?._id}`
                        );
                        setVideoBarActive(topic._id);
                        courseViewSidebar && window.innerWidth <= 640
                          ? dispatch(setCourseViewSidebar(false))
                          : null;
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={completedLectures.includes(topic?._id)}
                        onChange={() => { }}
                      />
                      {topic.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )) : (
            <div className="p-5 text-center text-richblack-400">
              <p>No course content available</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
