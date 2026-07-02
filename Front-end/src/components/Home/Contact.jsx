import React from "react";

const Contact = () => {
  return (
    <div>
      <section id="contact">
        <div className="min-h-screen bg-[#f0f4fa] px-4 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl font-bold mt-4">Contact Us</h1>
            <p className="text-gray-500 mt-2">
              Have questions or need assistance? We would love to hear from you.
            </p>
          </div>

          {/* Container */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* LEFT SIDE */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md">
                <div className="bg-blue-600 text-white p-3 rounded-full">
                  📍
                </div>
                <div>
                  <h3 className="text-blue-600 font-semibold">ADDRESS</h3>
                  <p>123 Al-Falaax Street, Mogadishu, Somalia</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md">
                <div className="bg-blue-600 text-white p-3 rounded-full">
                  📞
                </div>
                <div>
                  <h3 className="text-blue-600 font-semibold">PHONE</h3>
                  <p>+252 61 234 5678</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md">
                <div className="bg-blue-600 text-white p-3 rounded-full">
                  ✉️
                </div>
                <div>
                  <h3 className="text-blue-600 font-semibold">EMAIL</h3>
                  <p>info@alfalaaxschool.edu.so</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>

              <form className="space-y-5">
                <div>
                  <label className="text-sm text-gray-600">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Ahmed Mohamed Hassan"
                    className="w-full mt-1 p-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="ahmed@example.com"
                    className="w-full mt-1 p-3 bg:gray-400 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Message</label>
                  <textarea
                    rows="5"
                    placeholder="Write your message..."
                    className="w-full mt-1 p-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
