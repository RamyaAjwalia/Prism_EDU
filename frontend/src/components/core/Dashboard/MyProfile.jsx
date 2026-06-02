import { useEffect, useState } from "react"
import { RiEditBoxLine } from "react-icons/ri"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import ProgressBar from "@ramonak/react-progress-bar"

import { formattedDate } from "../../../utils/dateFormatter"
import IconBtn from "../../common/IconBtn"
import Img from './../../common/Img';
import { getUserEnrolledCourses } from "../../../services/operations/profileAPI"
import { dropCourse } from "../../../services/operations/studentFeaturesAPI"
import { ACCOUNT_TYPE } from "../../../utils/constants"



export default function MyProfile() {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState(null)
  const [loading, setLoading] = useState(false)

  // Scroll to the top of the page when the component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [])

  // Fetch enrolled courses for students
  const getEnrolledCourses = async () => {
    try {
      setLoading(true);
      const res = await getUserEnrolledCourses(token);
      setEnrolledCourses(res);
    } catch (error) {
      console.log("Could not fetch enrolled courses.")
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.accountType === ACCOUNT_TYPE.STUDENT && token) {
      getEnrolledCourses();
    }
  }, [user?.accountType, token])

  // Handle drop course
  const handleDropCourse = async (courseId, courseName, e) => {
    e.stopPropagation(); // Prevent navigation when clicking drop button
    
    if (window.confirm(`Are you sure you want to drop "${courseName}"? This action cannot be undone.`)) {
      await dropCourse(token, courseId, getEnrolledCourses);
    }
  }

  return (
    <>
      <h1 className="mb-14 text-4xl font-medium text-richblack-5 font-boogaloo text-center sm:text-left"> My Profile</h1>

      <div className="flex items-center justify-between rounded-2xl border-[1px] border-richblack-700 bg-richblack-800 p-8 px-3 sm:px-12">
        <div className="flex items-center gap-x-4">
          <Img
            src={user?.image}
            alt={`profile-${user?.firstName}`}
            className="aspect-square w-[78px] rounded-full object-cover"
          />
          <div className="space-y-1">
            <p className="text-lg font-semibold text-richblack-5 capitalize">
              {user?.firstName + " " + user?.lastName}
            </p>
            <p className="text-sm text-richblack-300">{user?.email}</p>
          </div>
        </div>

        <IconBtn
          text="Edit"
          onclick={() => {
            navigate("/dashboard/settings")
          }}
        >
          <RiEditBoxLine />
        </IconBtn>
      </div>

      <div className="my-10 flex flex-col gap-y-10 rounded-2xl border-[1px] border-richblack-700 bg-richblack-800 p-8 px-7 sm:px-12">
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold text-richblack-5">About</p>
          <IconBtn
            text="Edit"
            onclick={() => {
              navigate("/dashboard/settings")
            }}
          >
            <RiEditBoxLine />
          </IconBtn>
        </div>

        <p
          className={`${user?.additionalDetails?.about
            ? "text-richblack-5"
            : "text-richblack-400"
            } text-sm font-medium`}
        >
          {user?.additionalDetails?.about ?? "Write Something About Yourself"}
        </p>
      </div>

      <div className="my-10 flex flex-col gap-y-10 rounded-2xl border-[1px] border-richblack-700 bg-richblack-800 p-8 px-7 sm:px-12">
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold text-richblack-5">
            Personal Details
          </p>
          <IconBtn
            text="Edit"
            onclick={() => {
              navigate("/dashboard/settings")
            }}
          >
            <RiEditBoxLine />
          </IconBtn>
        </div>

        <div className="flex max-w-[500px] justify-between ">
          <div className="flex flex-col gap-y-5">

            <div>
              <p className="mb-2 text-sm text-richblack-600">First Name</p>
              <p className="text-sm font-semibold text-richblack-5 capitalize">
                {user?.firstName}
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm text-richblack-600">Account Type</p>
              <p className="text-sm font-semibold text-richblack-5 capitalize">
                {user?.accountType}
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm text-richblack-600">Email</p>
              <p className="text-sm font-semibold text-richblack-5">
                {user?.email}
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm text-richblack-600">Gender</p>
              <p className="text-sm font-semibold text-richblack-5">
                {user?.additionalDetails?.gender ?? "Add Gender"}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-y-5">
            <div>
              <p className="mb-2 text-sm text-richblack-600">Last Name</p>
              <p className="text-sm font-semibold text-richblack-5 capitalize">
                {user?.lastName}
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm text-richblack-600">Phone Number</p>
              <p className="text-sm font-semibold text-richblack-5">
                {user?.additionalDetails?.contactNumber ?? "Add Contact Number"}
              </p>
            </div>
            <div>
              <p className="mb-2 text-sm text-richblack-600">Date Of Birth</p>
              <p className="text-sm font-semibold text-richblack-5">
                {formattedDate(user?.additionalDetails?.dateOfBirth) ?? "Add Date Of Birth"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Enrolled Section - Only for Students */}
      {user?.accountType === ACCOUNT_TYPE.STUDENT && (
        <div className="my-10 flex flex-col gap-y-10 rounded-2xl border-[1px] border-richblack-700 bg-richblack-800 p-8 px-7 sm:px-12">
          <div className="flex w-full items-center justify-between">
            <p className="text-lg font-semibold text-richblack-5">
              Courses Enrolled
            </p>
            <button
              onClick={() => navigate("/dashboard/enrolled-courses")}
              className="text-sm font-medium text-yellow-50 hover:text-yellow-25 transition-colors"
            >
              View All
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8 text-richblack-400">
              Loading courses...
            </div>
          ) : enrolledCourses?.length === 0 ? (
            <div className="text-center py-8 text-richblack-400">
              You have not enrolled in any course yet.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {enrolledCourses?.slice(0, 5).map((course, index) => {
                const isCompleted = course.progressPercentage >= 100;
                return (
                  <div
                    key={course._id || index}
                    className="flex items-center gap-4 rounded-lg border border-richblack-700 p-4 hover:bg-richblack-700 transition-colors"
                  >
                    <div 
                      className="flex-1 flex items-center gap-4 cursor-pointer"
                      onClick={() => {
                        if (course.courseContent?.[0]?._id && course.courseContent?.[0]?.subSection?.[0]?._id) {
                          navigate(
                            `/view-course/${course._id}/section/${course.courseContent[0]._id}/sub-section/${course.courseContent[0].subSection[0]._id}`
                          )
                        }
                      }}
                    >
                      <Img
                        src={course.thumbnail}
                        alt={course.courseName}
                        className="h-16 w-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-richblack-5 truncate">
                          {course.courseName}
                        </p>
                        {isCompleted && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-green-500/20 text-green-400 rounded-full">
                            Completed
                          </span>
                        )}
                        {!isCompleted && course.progressPercentage > 0 && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded-full">
                            In Progress
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-richblack-400 mb-2 line-clamp-1">
                        {course.courseDescription}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-richblack-400">Progress</span>
                            <span className="text-richblack-300">{course.progressPercentage || 0}%</span>
                          </div>
                          <ProgressBar
                            completed={course.progressPercentage || 0}
                            height="6px"
                            isLabelVisible={false}
                            bgColor="#E2C044"
                            baseBgColor="#2C333F"
                          />
                        </div>
                      </div>
                    </div>
                    </div>
                    <button
                      onClick={(e) => handleDropCourse(course._id, course.courseName, e)}
                      className="flex-shrink-0 redButton"
                      title="Drop Course"
                    >
                      Drop
                    </button>
                  </div>
                );
              })}
              {enrolledCourses?.length > 5 && (
                <button
                  onClick={() => navigate("/dashboard/enrolled-courses")}
                  className="text-center py-3 text-sm font-medium text-yellow-50 hover:text-yellow-25 transition-colors"
                >
                  View {enrolledCourses.length - 5} more course{enrolledCourses.length - 5 > 1 ? 's' : ''}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </>
  )
}