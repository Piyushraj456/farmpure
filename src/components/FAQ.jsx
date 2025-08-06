import React from "react";

const FAQ = () => {
  const faqs = [
    {
      question: "How long does it take to ship my order?",
      answer: "Orders are usually shipped within 1-2 business days after placing the order.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "Any method of payments acceptable by you. For example: We accept MasterCard, Visa.",
    },
    {
      question: "What shipping options do you have?",
      answer: "For USA domestic orders we offer FedEx and USPS shipping. Contact us via email to learn more.",
    },
  ];

  return (
    <div className="bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Flex is the only SaaS business platform that lets you run your business on one platform,
          seamlessly across all digital channels.
        </p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 max-w-7xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-left flex items-start space-x-4"
          >
            <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5 10a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
