"use client";

import { Autocomplete } from "@react-md/core/autocomplete/Autocomplete";
import { Button } from "@react-md/core/button/Button";
import { Form } from "@react-md/core/form/Form";
import { Option } from "@react-md/core/form/Option";
import { Select } from "@react-md/core/form/Select";
import { TextArea } from "@react-md/core/form/TextArea";
import { TextField } from "@react-md/core/form/TextField";
import { Typography } from "@react-md/core/typography/Typography";
import { type FormEvent, useState } from "react";

import { DemoCard } from "./demo-card";

interface ContactValues {
  name: string;
  email: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const INITIAL_VALUES: ContactValues = {
  name: "",
  email: "",
  message: "",
};

const FRUITS = [
  "Manzana",
  "Plátano",
  "Cereza",
  "Fresa",
  "Kiwi",
  "Mango",
  "Naranja",
  "Pera",
  "Uva",
  "Sandía",
] as const;

function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Escribe tu nombre (mínimo 2 caracteres).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Introduce un correo electrónico válido.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  }
  return errors;
}

export function FormShowcase() {
  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [language, setLanguage] = useState("typescript");

  const updateField = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
    setLanguage("typescript");
  };

  return (
    <DemoCard
      id="formulario"
      title="Formulario, Select y Autocomplete"
      subtitle="Validación accesible en cliente, mensajes de error y controles de ReactMD."
    >
      <Form className="lab-demo-stack" noValidate onSubmit={handleSubmit}>
        <div className="lab-form-grid">
          <TextField
            id="contact-name"
            name="name"
            label="Nombre"
            autoComplete="name"
            value={values.name}
            error={Boolean(errors.name)}
            onChange={(event) => updateField("name", event.currentTarget.value)}
            messageProps={{
              error: Boolean(errors.name),
              children: errors.name ?? "Mínimo 2 caracteres.",
            }}
          />
          <TextField
            id="contact-email"
            name="email"
            type="email"
            label="Correo electrónico"
            autoComplete="email"
            value={values.email}
            error={Boolean(errors.email)}
            onChange={(event) => updateField("email", event.currentTarget.value)}
            messageProps={{
              error: Boolean(errors.email),
              children: errors.email ?? "Solo lo usaremos para responderte.",
            }}
          />
          <Select
            id="favorite-language"
            label="Lenguaje favorito"
            value={language}
            onChange={(event) => setLanguage(event.currentTarget.value)}
          >
            <Option value="typescript">TypeScript</Option>
            <Option value="javascript">JavaScript</Option>
            <Option value="scss">SCSS</Option>
            <Option value="html">HTML</Option>
          </Select>
          <Autocomplete
            label="Fruta favorita"
            placeholder="Escribe para filtrar"
            listboxLabel="Frutas disponibles"
            options={FRUITS}
          />
          <div className="lab-form-full">
            <TextArea
              id="contact-message"
              name="message"
              label="Mensaje"
              rows={3}
              value={values.message}
              error={Boolean(errors.message)}
              onChange={(event) => updateField("message", event.currentTarget.value)}
              messageProps={{
                error: Boolean(errors.message),
                children: errors.message ?? "Mínimo 10 caracteres.",
              }}
            />
          </div>
        </div>
        <div className="lab-form-actions">
          <Button type="submit" theme="primary" themeType="contained">
            Enviar mensaje
          </Button>
          <Button type="button" theme="primary" themeType="outline" onClick={handleReset}>
            Limpiar formulario
          </Button>
          <Typography type="body-2" className="lab-muted" data-testid="select-value">
            Lenguaje seleccionado: <strong>{language}</strong>
          </Typography>
        </div>
        <div aria-live="polite" data-testid="form-status">
          {submitted ? (
            <div className="lab-callout lab-callout--success">
              <span aria-hidden="true">✅</span>
              <Typography type="body-2" margin="none">
                <strong>Mensaje listo para enviar.</strong> Gracias {values.name.trim()};
                responderíamos a {values.email.trim()}.
              </Typography>
            </div>
          ) : (
            <Typography type="body-2" className="lab-muted" margin="none">
              El formulario no envía datos fuera del navegador; valida los campos y muestra el
              estado de éxito.
            </Typography>
          )}
        </div>
      </Form>
    </DemoCard>
  );
}
