"use client";

import { useState, FormEvent } from "react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    referenceName: "",
    cityName: "",
    universityWork: "",
    courseStream: "",
    whatsappNumber: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const referenceOptions = [
    "Select Reference",
    "Friend",
    "Social Media",
    "Website",
    "Event",
    "Other",
  ];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateWhatsAppNumber = (number: string): boolean => {
    const whatsappRegex = /^(\+91|\+49)\d{10}$/;
    return whatsappRegex.test(number.replace(/\s/g, ""));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.referenceName || formData.referenceName === "Select Reference") {
      newErrors.referenceName = "Please select a reference";
    }

    if (!formData.cityName.trim()) {
      newErrors.cityName = "City name is required";
    }

    if (!formData.universityWork.trim()) {
      newErrors.universityWork = "University/Work is required";
    }

    if (!formData.courseStream.trim()) {
      newErrors.courseStream = "Course/Stream is required";
    }

    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = "WhatsApp number is required";
    } else if (!validateWhatsAppNumber(formData.whatsappNumber)) {
      newErrors.whatsappNumber = "WhatsApp number must start with +91 or +49 followed by 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Construct WhatsApp message
    const message = `Hello! I would like to register with the following details:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Reference: ${formData.referenceName}
City: ${formData.cityName}
University/Work: ${formData.universityWork}
Course/Stream: ${formData.courseStream}`;

    // Remove + from the number for WhatsApp URL
    const cleanNumber = formData.whatsappNumber.replace(/\+/g, "");
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.location.href = whatsappUrl;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-2xl">
        <div className="bg-white px-6 py-8 shadow-sm sm:rounded-lg sm:px-12 dark:bg-zinc-900">
          <h1 className="mb-8 text-center text-3xl font-bold text-zinc-900 dark:text-white">
            Registration Form
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.firstName
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.lastName
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Reference Name */}
            <div>
              <label
                htmlFor="referenceName"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Reference Name <span className="text-red-500">*</span>
              </label>
              <select
                id="referenceName"
                name="referenceName"
                value={formData.referenceName}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.referenceName
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              >
                {referenceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.referenceName && (
                <p className="mt-1 text-sm text-red-500">{errors.referenceName}</p>
              )}
            </div>

            {/* City Name */}
            <div>
              <label
                htmlFor="cityName"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                City Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="cityName"
                name="cityName"
                value={formData.cityName}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.cityName
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.cityName && (
                <p className="mt-1 text-sm text-red-500">{errors.cityName}</p>
              )}
            </div>

            {/* University/Work */}
            <div>
              <label
                htmlFor="universityWork"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                University/Work <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="universityWork"
                name="universityWork"
                value={formData.universityWork}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.universityWork
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.universityWork && (
                <p className="mt-1 text-sm text-red-500">{errors.universityWork}</p>
              )}
            </div>

            {/* Course/Stream */}
            <div>
              <label
                htmlFor="courseStream"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Course/Stream <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="courseStream"
                name="courseStream"
                value={formData.courseStream}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.courseStream
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.courseStream && (
                <p className="mt-1 text-sm text-red-500">{errors.courseStream}</p>
              )}
            </div>

            {/* WhatsApp Number */}
            <div>
              <label
                htmlFor="whatsappNumber"
                className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="whatsappNumber"
                name="whatsappNumber"
                placeholder="+91XXXXXXXXXX or +49XXXXXXXXXX"
                value={formData.whatsappNumber}
                onChange={handleInputChange}
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 ${
                  errors.whatsappNumber
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-zinc-300 focus:border-blue-500 focus:ring-blue-500 dark:border-zinc-700"
                } dark:bg-zinc-800 dark:text-white`}
              />
              {errors.whatsappNumber && (
                <p className="mt-1 text-sm text-red-500">{errors.whatsappNumber}</p>
              )}
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Submit
              </button>
            </div>

            {/* Footer Text */}
            <div className="pt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
              Your data will be secured and only used for further event invitations.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
