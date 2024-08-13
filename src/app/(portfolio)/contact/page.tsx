import { Mail, Linkedin, Instagram, Twitter } from "lucide-react";
import ContactForm from "../_components/contact-form";
import SocialMediaButton from "../_components/social-btn";

const socialMediaData = [
  {
    icon: <Mail className="mr-2 h-5 w-5" />,
    label: "Email",
    url: "mailto:your-email@example.com", // Replace with your email
  },
  {
    icon: <Linkedin className="mr-2 h-5 w-5" />,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/your-profile", // Replace with your LinkedIn profile URL
  },
  {
    icon: <Instagram className="mr-2 h-5 w-5" />,
    label: "Instagram",
    url: "https://www.instagram.com/your-profile", // Replace with your Instagram profile URL
  },
  {
    icon: <Twitter className="mr-2 h-5 w-5" />,
    label: "Twitter",
    url: "https://twitter.com/your-profile", // Replace with your Twitter profile URL
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-lg mx-auto space-y-6 p-6">
      <h2 className="text-3xl font-semibold text-center">Book a Call</h2>
      {/* <p>integrate google meet or calendly here</p> */}
      {/* Social Media Buttons */}
      <div className="w-full grid grid-cols-2 md:grid-col-4 gap-2">
        {socialMediaData.map((buttonData, index) => (
          <SocialMediaButton
            key={index}
            icon={buttonData.icon}
            label={buttonData.label}
            url={buttonData.url}
          />
        ))}
      </div>

      {/* Contact Form */}
      <ContactForm />

      <p className="text-center text-gray-500">Avg response time: 1-2 hrs</p>
    </div>
  );
}
