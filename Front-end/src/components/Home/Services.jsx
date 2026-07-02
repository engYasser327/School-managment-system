import React from 'react'
import { services } from '../data/servicesData';

const Services = () => {
  return (
    <div>
         <section className="py-20 bg-white" id='services'>
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
             <span className="inline-block bg-blue-100 text-blue-600 font-semibold uppercase tracking-wider text-xs sm:text-sm px-5 py-2 rounded-full">
              What We Offer
            </span>

          <h2 className="text-4xl md:text-4xl pt-6 font-bold text-slate-900">
            Our Services
          </h2>

          <p className="mt-6 text-md text-slate-500 leading-7 w-[75%] text-center ml-10 lg:ml-30">
            A complete suite of digital tools designed to simplify school
            administration and elevate the learning experience.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="relative rounded-3xl border border-gray-200 bg-white p-10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >

                {/* Number */}

                <div className="absolute right-8 top-8 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                  {service.id}
                </div>

                {/* Icon */}

                <div className="w-14 h-14 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Icon size={38} />
                </div>

                {/* Title */}

                <h3 className="mt-8 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                {/* Description */}

                <p className="mt-5 text-lg text-slate-500 leading-9">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
    {/*  */}
    
    </div>
  )
}

export default Services