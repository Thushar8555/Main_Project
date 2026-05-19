import React from 'react'

function Contact() {
  return (
     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      {/* Header */}
      <h1 className="text-4xl font-bold mb-4">Contacts</h1>
      <p className="text-gray-600 max-w-xl text-center mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>


        {/* Contact Info + Map */}
        <div className="space-y-6">
          <div className="bg-white shadow-md rounded-lg p-6">
            <p className="font-semibold">📍 Address:</p>
            <p>123 Main Street, Apt 4B, Anytown, CA 91234</p>

            <p className="font-semibold mt-4">📞 Phone:</p>
            <p>+91 9874561230</p>

            <p className="font-semibold mt-4">📧 Email:</p>
            <p>havenhub@gmail.com</p>
          </div>

          {/* Map Embed */}
          <div className="overflow-hidden rounded-lg shadow-md">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.123456789!2d76.357!3d10.015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d123456789%3A0xabcdef!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v161234567890"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    
  )
}

export default Contact
