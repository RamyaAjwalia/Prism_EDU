import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Outlet, useParams, useNavigate } from "react-router-dom"

import VideoDetailsSidebar from "../components/core/ViewCourse/VideoDetailsSidebar"
import { getFullDetailsOfCourse } from "../services/operations/courseDetailsAPI"
import {
  setCompletedLectures,
  setCourseSectionData,
  setEntireCourseData,
  setTotalNoOfLectures,
} from "../slices/viewCourseSlice"

import { setCourseViewSidebar } from "../slices/sidebarSlice"
import { ACCOUNT_TYPE } from "../utils/constants"




export default function ViewCourse() {
  const { courseId } = useParams()
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)
  const dispatch = useDispatch()

  const navigate = useNavigate();

  // get Full Details Of Course
  useEffect(() => {
    ; (async () => {
      try {
        // Determine redirect path based on user type
        const redirectPath = user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN
          ? '/dashboard/my-courses'
          : '/dashboard/enrolled-courses';
        
        if (!courseId) {
          navigate(redirectPath);
          return;
        }
        
        const courseData = await getFullDetailsOfCourse(courseId, token);
        
        if (!courseData || !courseData.courseDetails) {
          navigate(redirectPath);
          return;
        }
        
        // For instructors, check if they own this course
        if ((user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN) 
            && courseData.courseDetails.instructor?._id !== user?._id) {
          // Instructor trying to view a course they don't own
          navigate(redirectPath);
          return;
        }
        
        // console.log("Course Data here... ", courseData.courseDetails)
        dispatch(setCourseSectionData(courseData.courseDetails.courseContent || []))
        dispatch(setEntireCourseData(courseData.courseDetails))
        dispatch(setCompletedLectures(courseData.completedVideos || []))
        let lectures = 0
        courseData?.courseDetails?.courseContent?.forEach((sec) => {
          lectures += sec.subSection.length
        })
        dispatch(setTotalNoOfLectures(lectures))
      } catch (error) {
        console.error("Error fetching course data:", error);
        const redirectPath = user?.accountType === ACCOUNT_TYPE.INSTRUCTOR || user?.accountType === ACCOUNT_TYPE.ADMIN
          ? '/dashboard/my-courses'
          : '/dashboard/enrolled-courses';
        navigate(redirectPath);
      }
    })()

  }, [courseId, token, navigate, dispatch, user])


  // handle sidebar for small devices
  const { courseViewSidebar } = useSelector(state => state.sidebar)
  const [screenSize, setScreenSize] = useState(undefined)

  // set curr screen Size
  useEffect(() => {
    const handleScreenSize = () => setScreenSize(window.innerWidth)

    window.addEventListener('resize', handleScreenSize);
    handleScreenSize();
    return () => window.removeEventListener('resize', handleScreenSize);
  })

  // close / open sidebar according screen size
  useEffect(() => {
    if (screenSize <= 640) {
      dispatch(setCourseViewSidebar(false))
    } else dispatch(setCourseViewSidebar(true))
  }, [screenSize])


  return (
    <>
      <div className="relative flex min-h-[calc(100vh-3.5rem)] ">
        {/* view course side bar */}
        {courseViewSidebar && <VideoDetailsSidebar />}

        <div className="h-[calc(100vh-3.5rem)] flex-1 overflow-auto mt-14">
          <div className="mx-6">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  )
}
