import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé !");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="w-full flex justify-center py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-3xl p-8 rounded-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white text-center">
          Contactez-moi
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Nom & Prénom"
              value={form.name}
              onChange={handleChange}
              className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 text-base focus:ring-2 focus:ring-pink-500 outline-none w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 text-base focus:ring-2 focus:ring-pink-500 outline-none w-full"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Objet"
            value={form.subject}
            onChange={handleChange}
            className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 text-base focus:ring-2 focus:ring-pink-500 outline-none w-full"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            rows="6"
            className="p-4 rounded-xl border border-gray-300 dark:border-gray-600 text-base focus:ring-2 focus:ring-pink-500 outline-none w-full resize-none"
          />

          <button
            type="submit"
            className="w-full py-3 text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl hover:opacity-90 transition-all"
          >
            Envoyer
          </button>
        </form>
      </div>
    </section>
  );
}
