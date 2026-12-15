import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello PR Digital Marketing Agency!

I want to enquire about your services.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Service: ${formData.service}
Message: ${formData.message}`;

    const whatsappUrl = `https://wa.me/917905336924?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10 px-5 py-20 md:py-28">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-black tracking-[0.35em] text-yellow-400">
            PR DIGITAL / CONTACT US
          </p>

          <h1 className="max-w-5xl text-4xl font-black leading-tight md:text-7xl">
            LET'S START
            <span className="block text-yellow-400">SOMETHING GREAT.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Have a business idea or looking for digital growth? Let's discuss
            your goals and find the right solution for your brand.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
              GET IN TOUCH
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              WE WOULD LOVE
              <span className="block text-yellow-400">TO HEAR FROM YOU.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-400">
              Whether you need a website, digital marketing, SEO, advertising or
              business growth solutions, our team is ready to help.
            </p>

            <div className="mt-10 space-y-5">
              <div className="rounded-xl border border-white/10 bg-[#111111] p-6">
                <p className="text-xs font-bold tracking-widest text-yellow-400">
                  OUR OFFICE
                </p>
                <p className="mt-3 text-lg font-bold">
                  PR Digital Marketing Agency
                </p>
                <p className="mt-2 text-sm leading-7 text-gray-400">
                  Govindpuri, Gwalior, Madhya Pradesh, India
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#111111] p-6">
                <p className="text-xs font-bold tracking-widest text-yellow-400">
                  WHATSAPP / PHONE
                </p>
                <a
                  href="https://wa.me/917905336924"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-xl font-bold text-white transition hover:text-yellow-400"
                >
                  +91 79053 36924 ↗
                </a>
                <p className="mt-2 text-xs text-gray-500">
                  Chat with our team on WhatsApp
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#111111] p-6">
                <p className="text-xs font-bold tracking-widest text-yellow-400">
                  EMAIL
                </p>
                <a
                  href="mailto:info@prdigitalmarketing.com"
                  className="mt-3 block text-base font-bold transition hover:text-yellow-400"
                >
                  info@prdigitalmarketing.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-yellow-500/20 bg-[#111111] p-6 md:p-9">
            <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
              SEND AN ENQUIRY
            </p>

            <h3 className="text-2xl font-black md:text-3xl">
              TELL US ABOUT YOUR PROJECT
            </h3>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-300">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-300">
                  Interested Service *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-4 py-4 text-sm text-white outline-none focus:border-yellow-400"
                >
                  <option value="">Select a service</option>
                  <option>Digital Marketing</option>
                  <option>SEO Services</option>
                  <option>Google Ads & Meta Ads</option>
                  <option>Website Development</option>
                  <option>Mobile App Development</option>
                  <option>Social Media Marketing</option>
                  <option>Software Solutions</option>
                  <option>Training & Internship</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-300">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Tell us about your requirements..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#080808] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-yellow-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-yellow-400 px-6 py-4 text-sm font-black text-black transition hover:bg-white"
              >
                SEND ENQUIRY ON WHATSAPP ↗
              </button>

              <p className="text-center text-xs leading-6 text-gray-500">
                Your enquiry will open directly in WhatsApp. Review and send the
                message to our team.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
