import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import useUserProperties from "../hooks/useUserProperties";
import "./AddProperty.css";

function AddProperty() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { properties, addProperty, updateProperty } = useUserProperties();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);
  const existingProperty = properties.find((p) => String(p.id) === String(id));

  const [form, setForm] = useState(() => {
    if (isEditMode && existingProperty) {
      return {
        title: existingProperty.title || "",
        city: existingProperty.city || "",
        district: existingProperty.district || "",
        price: existingProperty.price ? String(existingProperty.price) : "",
        rooms: existingProperty.rooms ? String(existingProperty.rooms) : "1",
        area: existingProperty.area ? String(existingProperty.area) : "",
        metroMinutes: existingProperty.metroMinutes
          ? String(existingProperty.metroMinutes)
          : "",
        type: existingProperty.type || "Вторичное жильё",
        image: existingProperty.image || "",
        description: existingProperty.description || "",
      };
    }
    return {
      title: "",
      city: "",
      district: "",
      price: "",
      rooms: "1",
      area: "",
      metroMinutes: "",
      type: "Вторичное жильё",
      image: "",
      description: "",
    };
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const next = {};
    if (form.title.trim().length < 5) next.title = "Название слишком короткое";
    if (!form.city.trim()) next.city = "Укажите город";
    if (!form.district.trim()) next.district = "Укажите район";
    if (Number(form.price) <= 0) next.price = "Цена должна быть больше 0";
    if (Number(form.area) <= 0) next.area = "Площадь должна быть больше 0";

    const img = form.image.trim();
    if (!img) next.image = "Вставьте ссылку на фото";
    else if (!img.startsWith("http") && !img.startsWith("/images/")) {
      next.image = "Ссылка должна начинаться с http(s):// или /images/";
    }

    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length === 0) {
      const propertyData = {
        title: form.title,
        city: form.city,
        district: form.district,
        price: Number(form.price),
        rooms: Number(form.rooms),
        area: Number(form.area),
        metroMinutes: form.metroMinutes ? Number(form.metroMinutes) : undefined,
        type: form.type,
        image: form.image.trim(),
        images: [form.image.trim()],
        description: form.description,
      };

      if (isEditMode) {
        updateProperty(existingProperty.id, propertyData);
        showToast("Объявление успешно обновлено");
      } else {
        addProperty({
          id: Date.now(),
          ...propertyData,
          isUserCreated: true,
          author: user.name,
        });
        showToast("Объявление опубликовано");
      }

      navigate("/profile");
    }
  }

  if (isEditMode && !existingProperty) {
    return <div className="empty-results">Объявление не найдено</div>;
  }

  return (
    <main className="add-property-page">
      <h1>
        {isEditMode ? "Редактировать объявление" : "Разместить объявление"}
      </h1>
      <form className="add-property-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <label>
            Название объекта
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Например: Уютная студия в центре"
            />
            {errors.title && (
              <span className="field-error">{errors.title}</span>
            )}
          </label>
        </div>

        <div className="form-row">
          <label>
            Город
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Москва"
            />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </label>
          <label>
            Район
            <input
              name="district"
              value={form.district}
              onChange={handleChange}
              placeholder="Сокольники"
            />
            {errors.district && (
              <span className="field-error">{errors.district}</span>
            )}
          </label>
        </div>

        <div className="form-row">
          <label>
            Цена (₽)
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="15000000"
            />
            {errors.price && (
              <span className="field-error">{errors.price}</span>
            )}
          </label>
          <label>
            Площадь (м²)
            <input
              name="area"
              type="number"
              value={form.area}
              onChange={handleChange}
              placeholder="45"
            />
            {errors.area && <span className="field-error">{errors.area}</span>}
          </label>
        </div>

        <div className="form-row">
          <label>
            Комнаты
            <select name="rooms" value={form.rooms} onChange={handleChange}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </label>
          <label>
            До метро (мин)
            <input
              name="metroMinutes"
              type="number"
              value={form.metroMinutes}
              onChange={handleChange}
              placeholder="10"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Тип недвижимости
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="Вторичное жильё">Вторичное жильё</option>
              <option value="Новостройка">Новостройка</option>
              <option value="Студия">Студия</option>
              <option value="Дом">Дом</option>
            </select>
          </label>
          <label>
            Ссылка на фотографию
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
            />
            {errors.image && (
              <span className="field-error">{errors.image}</span>
            )}
          </label>
        </div>

        <label>
          Описание
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
            placeholder="Расскажите об объекте..."
          />
        </label>

        <button type="submit" className="submit-btn">
          {isEditMode ? "Сохранить изменения" : "Опубликовать"}
        </button>
      </form>
    </main>
  );
}

export default AddProperty;
