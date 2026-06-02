import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import { useDispatch } from 'react-redux';

import HighlightText from '../components/core/HomePage/HighlightText'
import CTAButton from "../components/core/HomePage/Button"
import Footer from '../components/common/Footer'
import ReviewSlider from '../components/common/ReviewSlider'
import Course_Slider from '../components/core/Catalog/Course_Slider'

import { getCatalogPageData } from '../services/operations/pageAndComponentData'

import { 
    FaBook, 
    FaUsers, 
    FaClipboardCheck, 
    FaComments, 
    FaChartLine,
    FaBrain,
    FaGraduationCap,
    FaChalkboardTeacher,
    FaUserShield,
    FaRobot,
    FaLightbulb,
    FaArrowRight,
    FaCheckCircle
} from "react-icons/fa"
import { MdOutlineRateReview, MdQuiz, MdRecommend } from "react-icons/md"

import { motion } from 'framer-motion'
import { fadeIn } from './../components/common/motionFrameVarients';

const Home = () => {
    // Get courses data
    const [CatalogPageData, setCatalogPageData] = useState(null);
    const categoryID = "6506c9dff191d7ffdb4a3fe2" // hard coded
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCatalogPageData = async () => {
            const result = await getCatalogPageData(categoryID, dispatch);
            setCatalogPageData(result);
        }
        if (categoryID) {
            fetchCatalogPageData();
        }
    }, [categoryID])

    // Features data
    const features = [
        {
            icon: <FaBook className="text-4xl" />,
            title: "Create Courses",
            description: "Teachers can easily create and organize comprehensive courses with rich content, videos, and materials."
        },
        {
            icon: <FaUsers className="text-4xl" />,
            title: "Share Learning Materials",
            description: "Centralized platform for sharing documents, videos, presentations, and all learning resources."
        },
        {
            icon: <FaClipboardCheck className="text-4xl" />,
            title: "Manage Assignments",
            description: "Streamlined assignment creation, submission, and grading system for efficient academic management."
        },
        {
            icon: <FaComments className="text-4xl" />,
            title: "Communication",
            description: "Built-in communication tools for students, teachers, and administrators to interact seamlessly."
        },
        {
            icon: <FaChartLine className="text-4xl" />,
            title: "Track Progress",
            description: "Comprehensive analytics and progress tracking to monitor academic performance and achievements."
        },
        {
            icon: <FaBrain className="text-4xl" />,
            title: "AI-Powered Tools",
            description: "Advanced AI features for quiz generation and personalized learning recommendations."
        }
    ];

    // User roles data
    const userRoles = [
        {
            icon: <FaGraduationCap className="text-5xl" />,
            title: "Students",
            description: "Access courses, submit assignments, take AI-generated quizzes, track your progress, and receive personalized recommendations.",
            color: "bg-blue-500"
        },
        {
            icon: <FaChalkboardTeacher className="text-5xl" />,
            title: "Teachers",
            description: "Create engaging courses, share materials, manage assignments, generate AI quizzes, and monitor student progress.",
            color: "bg-green-500"
        },
        {
            icon: <FaUserShield className="text-5xl" />,
            title: "Administrators",
            description: "Oversee the entire platform, manage users, courses, categories, and ensure smooth operations.",
            color: "bg-purple-500"
        }
    ];

    // AI Features data
    const aiFeatures = [
        {
            icon: <MdQuiz className="text-5xl" />,
            title: "AI Quiz Generation",
            description: "Automatically generate comprehensive quizzes based on your study materials. Our AI analyzes course content and creates relevant questions to test your understanding.",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            icon: <MdRecommend className="text-5xl" />,
            title: "Smart Recommendations",
            description: "Get personalized course recommendations based on your quiz scores. The AI identifies knowledge gaps and suggests what to study next for optimal learning.",
            gradient: "from-purple-500 to-pink-500"
        }
    ];

    return (
        <React.Fragment>
            {/* Hero Section */}
            <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-richblack-900 via-richblack-800 to-richblack-900">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                <div className="relative z-10 w-11/12 max-w-maxContent mx-auto py-20">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        animate='show'
                        className="text-center"
                    >
                        <motion.div
                            variants={fadeIn('up', 0.3)}
                            initial='hidden'
                            animate='show'
                            className="mb-6"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-richblue-500/20 text-richblue-300 text-sm font-semibold border border-richblue-500/30">
                                Modern Learning Management System
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeIn('up', 0.4)}
                            initial='hidden'
                            animate='show'
                            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                        >
                            Welcome to <HighlightText text={"PrismEDU"} />
                        </motion.h1>

                        <motion.p
                            variants={fadeIn('up', 0.5)}
                            initial='hidden'
                            animate='show'
                            className="text-xl md:text-2xl text-richblack-300 mb-8 max-w-4xl mx-auto leading-relaxed"
                        >
                            A modern Learning Management System built to simplify and enhance online education. 
                            One centralized platform for students, teachers, and administrators to create courses, 
                            share materials, manage assignments, communicate, and track progress.
                        </motion.p>

                        <motion.div
                            variants={fadeIn('up', 0.6)}
                            initial='hidden'
                            animate='show'
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10"
                        >
                            <CTAButton active={true} linkto={"/signup"}>
                                <div className="flex items-center gap-2">
                                    Get Started Free
                                    <FaArrowRight />
                                </div>
                            </CTAButton>
                            <CTAButton active={false} linkto={"/catalog"}>
                                Browse Courses
                            </CTAButton>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <div className="w-6 h-10 border-2 border-richblack-500 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-richblack-500 rounded-full mt-2"></div>
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-pure-greys-5">
                <div className="w-11/12 max-w-maxContent mx-auto">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-richblack-900 mb-4">
                            Everything You Need in <HighlightText text={"One Platform"} />
                        </h2>
                        <p className="text-lg text-richblack-600 max-w-3xl mx-auto">
                            PrismEDU provides all the tools necessary for effective online education management
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                variants={fadeIn('up', 0.2)}
                                initial='hidden'
                                whileInView={'show'}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-richblack-100 hover:border-richblue-500 group"
                            >
                                <div className="text-richblue-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-richblack-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-richblack-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Features Section */}
            <section className="py-20 bg-gradient-to-br from-richblack-900 via-richblack-800 to-richblack-900 text-white">
                <div className="w-11/12 max-w-maxContent mx-auto">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-richblue-500/20 text-richblue-300 border border-richblue-500/30">
                            <FaRobot className="text-xl" />
                            <span className="font-semibold">AI-Powered Learning</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Intelligent Learning <HighlightText text={"Tools"} />
                        </h2>
                        <p className="text-lg text-richblack-300 max-w-3xl mx-auto">
                            Leverage cutting-edge AI technology to enhance your learning experience
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {aiFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                variants={fadeIn(index % 2 === 0 ? 'left' : 'right', 0.3)}
                                initial='hidden'
                                whileInView={'show'}
                                viewport={{ once: true, amount: 0.3 }}
                                className={`bg-gradient-to-br ${feature.gradient} p-8 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300`}
                            >
                                <div className="text-white mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-white/90 text-lg leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Roles Section */}
            <section className="py-20 bg-pure-greys-5">
                <div className="w-11/12 max-w-maxContent mx-auto">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-richblack-900 mb-4">
                            Built for <HighlightText text={"Everyone"} />
                        </h2>
                        <p className="text-lg text-richblack-600 max-w-3xl mx-auto">
                            PrismEDU serves students, teachers, and administrators with tailored features for each role
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {userRoles.map((role, index) => (
                            <motion.div
                                key={index}
                                variants={fadeIn('up', 0.2)}
                                initial='hidden'
                                whileInView={'show'}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-richblue-500 group"
                            >
                                <div className={`${role.color} text-white w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {role.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-richblack-900 mb-4">
                                    {role.title}
                                </h3>
                                <p className="text-richblack-600 leading-relaxed">
                                    {role.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Showcase Section */}
            {CatalogPageData && (
                <section className="py-20 bg-richblack-900 text-white">
                    <div className="w-11/12 max-w-maxContent mx-auto">
                        <motion.div
                            variants={fadeIn('up', 0.2)}
                            initial='hidden'
                            whileInView={'show'}
                            viewport={{ once: true, amount: 0.3 }}
                            className="mb-12"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                Popular <HighlightText text={"Courses"} />
                            </h2>
                            <p className="text-lg text-richblack-300">
                                Explore our most popular courses and start your learning journey today
                            </p>
                        </motion.div>

                        {CatalogPageData?.selectedCategory?.courses && (
                            <div className="mb-12">
                                <Course_Slider Courses={CatalogPageData.selectedCategory.courses} />
                            </div>
                        )}

                        {CatalogPageData?.mostSellingCourses && (
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Top Enrollments</h3>
                                <Course_Slider Courses={CatalogPageData.mostSellingCourses} />
                            </div>
                        )}

                        <div className="text-center mt-12">
                            <CTAButton active={true} linkto={"/catalog"}>
                                <div className="flex items-center gap-2">
                                    View All Courses
                                    <FaArrowRight />
                                </div>
                            </CTAButton>
                        </div>
                    </div>
                </section>
            )}

            {/* Benefits Section */}
            <section className="py-20 bg-pure-greys-5">
                <div className="w-11/12 max-w-maxContent mx-auto">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-richblack-900 mb-4">
                            Why Choose <HighlightText text={"PrismEDU"} />
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            variants={fadeIn('left', 0.3)}
                            initial='hidden'
                            whileInView={'show'}
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <h3 className="text-3xl font-bold text-richblack-900 mb-6">
                                Centralized Learning Platform
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "All-in-one platform for complete education management",
                                    "Seamless integration of courses, assignments, and communication",
                                    "Real-time progress tracking and analytics",
                                    "AI-powered tools for enhanced learning experience",
                                    "Easy-to-use interface for all user types",
                                    "Secure and reliable platform for educational institutions"
                                ].map((benefit, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <FaCheckCircle className="text-richblue-500 text-xl mt-1 flex-shrink-0" />
                                        <span className="text-richblack-700 text-lg">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            variants={fadeIn('right', 0.3)}
                            initial='hidden'
                            whileInView={'show'}
                            viewport={{ once: true, amount: 0.3 }}
                            className="bg-gradient-to-br from-richblue-500 to-cyan-500 p-8 rounded-2xl text-white"
                        >
                            <FaLightbulb className="text-6xl mb-6" />
                            <h3 className="text-3xl font-bold mb-4">
                                Smart Learning with AI
                            </h3>
                            <p className="text-lg leading-relaxed mb-6">
                                Our AI analyzes your quiz performance and study materials to provide personalized recommendations, 
                                helping you focus on areas that need improvement and suggesting the best learning path forward.
                            </p>
                            <CTAButton active={true} linkto={"/signup"}>
                                Experience AI Learning
                            </CTAButton>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="py-20 bg-richblack-900 text-white">
                <div className="w-11/12 max-w-maxContent mx-auto">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 flex justify-center items-center gap-3">
                            What Our <HighlightText text={"Learners Say"} />
                            <MdOutlineRateReview className='text-yellow-25' />
                        </h2>
                    </motion.div>
                    <ReviewSlider />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-richblue-500 via-richblue-600 to-cyan-500 text-white">
                <div className="w-11/12 max-w-maxContent mx-auto text-center">
                    <motion.div
                        variants={fadeIn('up', 0.2)}
                        initial='hidden'
                        whileInView={'show'}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Ready to Transform Your Learning?
                        </h2>
                        <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                            Join thousands of students and educators already using PrismEDU to enhance their online learning experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <CTAButton active={true} linkto={"/signup"}>
                                <div className="flex items-center gap-2">
                                    Get Started Free
                                    <FaArrowRight />
                                </div>
                            </CTAButton>
                            <CTAButton active={false} linkto={"/about"}>
                                Learn More
                            </CTAButton>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </React.Fragment>
    )
}

export default Home
