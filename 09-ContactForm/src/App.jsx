import React, { useState } from 'react'

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
}

const initialErrors = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
}

const App = () => {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState(initialErrors)
  const [submitted, setSubmitted] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateField = (field, value) => {
    switch (field) {
      case 'name':
        return value.trim() === '' ? 'Enter name' : ''
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter valid email'
      case 'phone':
        return /^\d{10}$/.test(value) ? '' : 'Enter valid number'
      case 'subject':
        return value === '' ? 'Select a subject' : ''
      case 'message':
        if (value.length < 20) {
          return 'Message must be atleast 20 characters'
        }
        if (value.length > 500) {
          return 'Message cannot exceed 500 characters'
        }
        return ''
      default:
        return ''
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))

    if (submitted) {
      setErrors(prev => ({
        ...prev,
        [field]: validateField(field, value)
      }))
    }
  }

  const validate = (data) => {
    return {
      name: validateField('name', data.name),
      email: validateField('email', data.email),
      phone: validateField('phone', data.phone),
      subject: validateField('subject', data.subject),
      message: validateField('message', data.message)
    }
  }

  const handleSubmit = (e) => {
    e?.preventDefault()
    setSubmitted(true)
    const newErrors = validate(formData)
    setErrors(newErrors)
    const hasErrors = Object.values(newErrors).some(err => err !== '')
    if (hasErrors) return
    setIsSuccess(true)
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setErrors(initialErrors)
    setSubmitted(false)
    setIsSuccess(false)
  }

  const isMessageCountInvalid =
    formData.message.length > 0 &&
    (formData.message.length < 20 || formData.message.length > 500)

  if (isSuccess) {
    return (
      <div className="page-shell">
        <div className="success-card">
          <p className="success-card__eyebrow">Message sent</p>
          <h2 className="success-card__title">Thank you, {formData.name}</h2>
          <p className="success-card__text">
            Your <strong>{formData.subject}</strong> request has been received.
          </p>
          <button
            type="button"
            className="button button--secondary"
            onClick={handleReset}
          >
            Back to form
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form__header">
          <p className="contact-form__eyebrow">Contact us</p>
          <h1 className="contact-form__title">Send us a message</h1>
          <p className="contact-form__subtitle">
            Fill out the form and we&apos;ll get back to you soon.
          </p>
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="name">Name</label>
          <input
            className={`form-field__input ${errors.name ? 'form-field__input--error' : ''}`}
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
          {errors.name && <span className="form-field__error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="email">Email</label>
          <input
            className={`form-field__input ${errors.email ? 'form-field__input--error' : ''}`}
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          {errors.email && <span className="form-field__error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="phone">Phone</label>
          <input
            className={`form-field__input ${errors.phone ? 'form-field__input--error' : ''}`}
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
          {errors.phone && <span className="form-field__error">{errors.phone}</span>}
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="subject">Subject</label>
          <select
            className={`form-field__input ${errors.subject ? 'form-field__input--error' : ''}`}
            id="subject"
            value={formData.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
          >
            <option value="">-- Select Subject --</option>
            <option value="General">General</option>
            <option value="Support">Support</option>
            <option value="Sales">Sales</option>
          </select>
          {errors.subject && <span className="form-field__error">{errors.subject}</span>}
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="msg">Message</label>
          <textarea
            className={`form-field__input form-field__input--textarea ${errors.message ? 'form-field__input--error' : ''}`}
            name="message"
            id="msg"
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
          />
          {errors.message && <span className="form-field__error">{errors.message}</span>}
        </div>

        <p className={`character-count ${isMessageCountInvalid ? 'character-count--error' : ''}`}>
          {formData.message.length}/500 Chars
        </p>

        <button
          type="button"
          className="button"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default App
