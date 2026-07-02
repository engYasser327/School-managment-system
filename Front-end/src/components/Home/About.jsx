import React from 'react'
import { FaStar, FaUserGraduate } from 'react-icons/fa'
import { LuCircleCheckBig } from 'react-icons/lu'

const About = () => {
  return (
    <div>
         <section className="bg-[#EEF4FC] py-16 lg:py-24" id='about'>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <img
              src="/images/classroom.png"
              alt="Classroom"
              className="w-full h-48 sm:h-60 lg:h-72 object-cover scale-x-100 rounded-[30px] shadow-xl"
            />

            <img
              src="/images/maktabad.png"
              alt="Library"
              className="w-full h-48 sm:h-60 lg:h-72 object-cover rounded-[30px] shadow-xl lg:mt-12"
            />

            <img
              src="/images/Booksimage.png"
              alt="Books"
              className="w-full h-48 sm:h-60 lg:h-72 object-cover rounded-[30px] shadow-xl"
            />

            <img
              src="/images/Abcimage.png"
              alt="Students"
              className="w-full h-48 sm:h-60 lg:h-72 object-cover rounded-[30px] shadow-xl lg:-mt-12"
            />
          </div>

          {/* ================= Right Content ================= */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-600 font-semibold uppercase tracking-wider text-xs sm:text-sm px-5 py-2 rounded-full">
              About Al-Falaax School
            </span>

            <h2 className="mt-6 text-3xl sm:text-4xl lg:text-4.5xl font-bold leading-tight text-gray-900">
              Building Futures Through
              <span className="block text-blue-600">
                Excellence in Education
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-base sm:text-lg lg:text-lg leading-8 lg:leading-7">
              Al-Falaax School is dedicated to providing high-quality education,
              character development, and innovation. We prepare students with
              the knowledge, confidence, and practical skills they need to
              succeed in today's world through experienced teachers, modern
              classrooms, and a supportive learning environment.
            </p>

            {/* Card 1 */}
            <div className="mt-10 bg-white rounded-3xl shadow-lg border border-gray-100 p-5 sm:p-7 flex gap-5 hover:shadow-2xl transition duration-300">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-600 flex justify-center items-center shrink-0">
                <FaStar className="text-white text-xl" />
              </div>

              <div>
                <h3 className="text-xl sm:text-xl font-bold text-gray-900">
                  Quality Education
                </h3>

                <p className="mt-2 text-gray-500 leading-6 text-sm sm:text-base lg:text-md">
                  We provide a high standard of education through experienced
                  teachers, interactive classrooms, 
                 
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="mt-6 bg-white rounded-3xl shadow-lg border border-gray-100 p-5 sm:p-7 flex gap-5 hover:shadow-2xl transition duration-300">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-600 flex justify-center items-center shrink-0">
                <FaUserGraduate className="text-white text-2xl" />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  Qualified Teachers
                </h3>

                <p className="mt-2 text-gray-500 leading-6 text-sm sm:text-base lg:text-md">
                  Our certified and experienced teachers are committed to
                  inspiring students.
                </p>
              </div>
            </div>
            <div className="mt-6 bg-white rounded-3xl shadow-lg border border-gray-100 p-5 sm:p-7 flex gap-5 hover:shadow-2xl transition duration-300">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-blue-600 flex justify-center items-center shrink-0">
                <LuCircleCheckBig className="text-white text-2xl" />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                 Student Success
                </h3>

                <p className="mt-2 text-gray-500 leading-6 text-sm sm:text-base lg:text-md">
                  Al-Falaax graduates consistently excel in higher education and careers, driven by a culture of ambition and support.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default About