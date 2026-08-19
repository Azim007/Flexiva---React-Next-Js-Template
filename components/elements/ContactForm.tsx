"use client";

import { useState } from "react";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    subject: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error("Invalid server response");
      }

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          subject: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submit error:", error);
      setStatus("error");
    }
  };

  return (

    <form onSubmit={handleSubmit} className="contact-form">
      <div className="row clearfix">
          <div className="col-lg-6 col-md-6 col-sm-12 input-column">
              <div className="form-group">
                  <input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  />
              </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 input-column">
              <div className="form-group">
                  <input
                  name="phone"
                  placeholder="Ph"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  />
              </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 input-column">
              <div className="form-group">
                  <input
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  />
              </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 input-column">
              <div className="form-group">
                  <input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  />
              </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 input-column">
              <div className="form-group">
                  <textarea
                  name="message"
                  placeholder="Write Your Messge..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  />
              </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 btn-column">
              <div className="message-btn pt_20 centred">
                  <button className="theme-btn" type="submit" name="submit-form"><span className="text">Send Your Message</span><span className="icon"><i className="icon-right"></i></span></button>
              </div>
          </div>
      </div>
      {status === "loading" && <p>Sending...</p>}
      {status === "success" && <p>Message sent successfully ✅</p>}
      {status === "error" && <p>Something went wrong ❌</p>}
  </form>
  );
}