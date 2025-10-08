import React, { useState } from "react";
import { client } from "../graphql/client";

// --------------------------
// Queries y Mutations
// --------------------------
export const GET_PERSONAS = `
  query {
    allPersonas {
      id
      nombre
      apellidoPaterno
      apellidoMaterno
      direccion
      edad
      email
      telefono
    }
  }
`;

export const CREATE_PERSONA = `
  mutation CreatePersona(
    $nombre: String!, 
    $apellidoPaterno: String!, 
    $apellidoMaterno: String!, 
    $direccion: String!, 
    $edad: Int!, 
    $email: String!, 
    $telefono: String
  ) {
    createPersona(
      nombre: $nombre, 
      apellidoPaterno: $apellidoPaterno, 
      apellidoMaterno: $apellidoMaterno, 
      direccion: $direccion, 
      edad: $edad, 
      email: $email, 
      telefono: $telefono
    ) {
      persona {
        id
        nombre
        apellidoPaterno
        apellidoMaterno
        direccion
        edad
        email
        telefono
      }
    }
  }
`;

export const UPDATE_PERSONA = `
  mutation UpdatePersona(
    $id: ID!,
    $nombre: String,
    $apellidoPaterno: String,
    $apellidoMaterno: String,
    $direccion: String,
    $edad: Int,
    $email: String,
    $telefono: String
  ) {
    updatePersona(
      id: $id,
      nombre: $nombre,
      apellidoPaterno: $apellidoPaterno,
      apellidoMaterno: $apellidoMaterno,
      direccion: $direccion,
      edad: $edad,
      email: $email,
      telefono: $telefono
    ) {
      persona {
        id
        nombre
        apellidoPaterno
        apellidoMaterno
        direccion
        edad
        email
        telefono
      }
    }
  }
`;

export const DELETE_PERSONA = `
  mutation DeletePersona($id: ID!) {
    deletePersona(id: $id) {
      ok
    }
  }
`;

// --------------------------
// Formulario de Persona
// --------------------------
interface PersonaFormProps {
  onSaved: () => void;
  personaToEdit?: any;
}

const PersonaForm: React.FC<PersonaFormProps> = ({ onSaved, personaToEdit }) => {
  const [nombre, setNombre] = useState(personaToEdit?.nombre || "");
  const [apellidoPaterno, setApellidoPaterno] = useState(personaToEdit?.apellidoPaterno || "");
  const [apellidoMaterno, setApellidoMaterno] = useState(personaToEdit?.apellidoMaterno || "");
  const [direccion, setDireccion] = useState(personaToEdit?.direccion || "");
  const [edad, setEdad] = useState<number | "">(personaToEdit?.edad || "");
  const [email, setEmail] = useState(personaToEdit?.email || "");
  const [telefono, setTelefono] = useState(personaToEdit?.telefono || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (personaToEdit) {
        await client.request(UPDATE_PERSONA, {
          id: personaToEdit.id,
          nombre,
          apellidoPaterno,
          apellidoMaterno,
          direccion,
          edad: Number(edad),
          email,
          telefono,
        });
        alert("Persona actualizada correctamente!");
      } else {
        await client.request(CREATE_PERSONA, {
          nombre,
          apellidoPaterno,
          apellidoMaterno,
          direccion,
          edad: Number(edad),
          email,
          telefono: telefono || null,
        });
        alert("Persona creada correctamente!");
      }

      // Limpiar formulario
      setNombre("");
      setApellidoPaterno("");
      setApellidoMaterno("");
      setDireccion("");
      setEdad("");
      setEmail("");
      setTelefono("");

      onSaved();
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <input placeholder="Apellido Paterno" value={apellidoPaterno} onChange={(e) => setApellidoPaterno(e.target.value)} required />
      <input placeholder="Apellido Materno" value={apellidoMaterno} onChange={(e) => setApellidoMaterno(e.target.value)} required />
      <input placeholder="Direccion" value={direccion} onChange={(e) => setDireccion(e.target.value)} required />
      <input placeholder="Edad" type="number" value={edad} onChange={(e) => setEdad(e.target.value === "" ? "" : Number(e.target.value))} required />
      <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input placeholder="Telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
      <button type="submit">{personaToEdit ? "Actualizar Persona" : "Crear Persona"}</button>
    </form>
  );
};

export default PersonaForm;

