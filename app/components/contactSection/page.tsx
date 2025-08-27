'use client';

import { useState } from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import CustomLeetCodeIcon from '@/app/utils/customLeetCodeIcon';
import ButtonPrimary from '@/app/utils/buttonPrimary';
import Mailgun from 'mailgun.js';
import HCaptcha from '@hcaptcha/react-hcaptcha';

type ContactData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  hcaptchaToken: string;
};

async function sendSimpleMessage(content: ContactData) {
  const mailgun = new Mailgun(FormData);
  const mg = mailgun.client({
    username: 'api',
    key: '1ec58478c8950fd7cb05104de3977715-45de04af-fe594422',
  });

  const emailMessage = `
    Hi Shantanu S., you just received an email from your portfolio!
    --------------------------
    Name: ${content.name}
    Email: ${content.email}
    Subject: ${content.subject}
    Message: ${content.message}
  `.trim();

  try {

    const response = await mg.messages.create('sandbox7d3921d805a24e19915b155c3e837d97.mailgun.org', {
      from: 'Mailgun Sandbox <postmaster@sandbox7d3921d805a24e19915b155c3e837d97.mailgun.org>',
      to: ['Shantanu S. <shantanusoni86@gmail.com>'],
      subject: '📬 New Portfolio Contact Submission',
      text: emailMessage,
    });

    console.log('Mailgun response:', response);
  } catch (error) {
    console.error('Mailgun error:', error);
    alert('Failed to send message. Please try again.');
  }
}

const handleContactFormSubmit = async (
  e: React.FormEvent<HTMLFormElement>,
  hcaptchaToken: string | null
) => {
  e.preventDefault();

  if (!hcaptchaToken) {
    alert('Please complete the hCaptcha verification.');
    return;
  }

  const form = e.currentTarget;
  const formData = new FormData(form);

  const name = formData.get('name')?.toString().trim() || '';
  const email = formData.get('email')?.toString().trim() || '';
  const subject = formData.get('subject')?.toString().trim() || '';
  const city = formData.get('city')?.toString().trim() || '';
  const message = formData.get('message')?.toString().trim() || '';

  if(city) {
    return;
  }

  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  form.reset();

  await sendSimpleMessage({ name, email, subject, message, hcaptchaToken });
};

const ContactSection: React.FC = () => {
  const [hcaptchaToken, setHcaptchaToken] = useState<string | null>(null);

  return (
    <section id="contact" className="w-full bg-white flex justify-center px-0 py-8">
      <div className="w-11/12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Let's Connect</h2>

        <div className="flex flex-col md:flex-row gap-10 justify-between items-start">
          {/* Contact Info */}
          <div className="w-full md:w-1/2 text-left bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Reach me directly</h3>
            <p className="text-gray-600 mb-5 text-sm sm:text-base">
              Whether you’re looking to collaborate, have a question about my work, or just want to say hello — I’d love to connect. Feel free to reach out to discuss ideas, request a quote, or start a conversation. I’m always open to freelance opportunities and meaningful tech collaborations.
            </p>
            <div className="contact-cta flex justify-start items-center gap-5">
              <ButtonPrimary url="mailto:shantanusoni86@gmail.com" title="Email" />
              <div className="flex gap-4 text-xl">
                <a href="https://github.com/shantanu-wdev" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-gray-500 transition">
                  <FaGithub />
                </a>
                {/* <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition">
                  <FaLinkedin />
                </a> */}
                <a href="https://leetcode.com/u/shantanu_108/" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-gray-500 transition">
                  <CustomLeetCodeIcon />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={(e) => handleContactFormSubmit(e, hcaptchaToken)} className="w-full md:w-1/2 bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl p-6 shadow-md space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" name="name" required placeholder="Your name" className="w-full border text-gray-900 border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" name="email" required placeholder="you@example.com" className="w-full border text-gray-900 border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input type="text" name="subject" required placeholder="Your subject" className="w-full border text-gray-900 border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800" />
            </div>
            <div className="hidden">
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" placeholder="Your City" className="w-full border text-gray-900 border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea name="message" required placeholder="What would you like to say?" className="w-full text-gray-900 border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800" />
            </div>
            <HCaptcha
              sitekey='099a97a0-795a-41ac-abc2-38e651baa678'
              onVerify={(token) => setHcaptchaToken(token)}
              onExpire={() => setHcaptchaToken(null)}
            />
            <button type="submit" className="w-full bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;