import { useState } from "react";
import "./Contacts.css";

function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSent(false);
  }

  function validate() {
    const next = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (form.name.trim().length < 2) {
      next.name = "Введите имя";
    }
    if (!emailRegex.test(form.email)) {
      next.email = "Введите корректный email (например, name@mail.ru)";
    }
    if (form.message.trim().length < 10) {
      next.message = "Сообщение должно быть не короче 10 символов";
    }
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <main className="contacts-page">
      <h1>Контакты</h1>
      <p className="contacts-subtitle">
        Есть вопрос или предложение? Напишите нам — ответим в течение дня.
      </p>

      <div className="contacts-grid">
        <div className="contacts-info">
          <h2>Как с нами связаться</h2>
          <ul>
            <li>
              <strong>Email:</strong> info@PropertyFlow.ru
            </li>
            <li>
              <strong>Телефон:</strong> +7 (999) 666-67-67
            </li>
            <li>
              <strong>Офис:</strong> Москва, ул. Пушкина, 67
            </li>
            <li>
              <strong>Часы работы:</strong> Пн–Пт, 9:00–18:00
            </li>
          </ul>
        </div>

        <form className="contacts-form" onSubmit={handleSubmit} noValidate>
          <label>
            Имя
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Как к вам обращаться"
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </label>

          <label>
            Сообщение
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Ваш вопрос или предложение"
            />
            {errors.message && (
              <span className="field-error">{errors.message}</span>
            )}
          </label>

          <button type="submit" className="contacts-submit">
            Отправить
          </button>

          {sent && (
            <p className="contacts-success">Спасибо! Сообщение отправлено.</p>
          )}
        </form>
      </div>
    </main>
  );
}

export default Contacts;
