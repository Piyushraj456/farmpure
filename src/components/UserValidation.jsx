import React from "react";

const UserValidation = () => {
  return (
    <section
      className="py-20 xl:py-24 bg-[#d3e8d9]"
      style={{
        backgroundImage: "url('flex-ui-assets/elements/pattern-white.svg')",
        backgroundPosition: "center",
      }}
    >
      <div className="container px-4 mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 xl:mb-24">
          <span className="inline-block py-px px-2 mb-4 text-xs leading-5 text-green-500 bg-green-100 font-medium uppercase rounded-9xl">
            Numbers
          </span>
          <h3 className="mb-4 text-4xl md:text-5xl text-coolGray-900 font-bold tracking-tighter">
            Empowering Farmers with Data
          </h3>
          <p className="text-lg md:text-xl text-coolGray-500 font-medium max-w-3xl mx-auto">
            Farmpure is the ultimate marketplace connecting farmers and buyers. We use powerful data-driven tools to make the agricultural supply chain more efficient and effective for everyone.
          </p>
        </div>

        {/* Numbers Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {/* Card 1 */}
          <div>
            <h2 className="mb-4 text-4xl lg:text-5xl text-coolGray-900 font-bold tracking-tighter">
              120+
            </h2>
            <h3 className="mb-2 text-lg md:text-xl text-coolGray-800 font-bold">
              Farmers Supported
            </h3>
            <p className="text-coolGray-500 font-medium">
              Connecting farmers with reliable buyers worldwide.
            </p>
          </div>
          {/* Card 2 */}
          <div>
            <h2 className="mb-4 text-4xl lg:text-5xl text-coolGray-900 font-bold tracking-tighter">
              445+
            </h2>
            <h3 className="mb-2 text-lg md:text-xl text-coolGray-800 font-bold">
              Revenue Generated
            </h3>
            <p className="text-coolGray-500 font-medium">
              Helping farmers boost their income with competitive pricing.
            </p>
          </div>
          {/* Card 3 */}
          <div>
            <h2 className="mb-4 text-4xl lg:text-5xl text-coolGray-900 font-bold tracking-tighter">
              250+
            </h2>
            <h3 className="mb-2 text-lg md:text-xl text-coolGray-800 font-bold">
              Hours Saved
            </h3>
            <p className="text-coolGray-500 font-medium">
              Simplifying logistics and market access for farmers.
            </p>
          </div>
          {/* Card 4 */}
          <div>
            <h2 className="mb-4 text-4xl lg:text-5xl text-coolGray-900 font-bold tracking-tighter">
              500+
            </h2>
            <h3 className="mb-2 text-lg md:text-xl text-coolGray-800 font-bold">
              Unique Users
            </h3>
            <p className="text-coolGray-500 font-medium">
              Bringing farmers and buyers together under one platform.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserValidation;
