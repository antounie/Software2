import React, { useEffect, useState } from "react";
import { client } from "../graphql/client";
import { GET_PERSONAS, DELETE_PERSONA } from "../graphql/personaQueries";
import type { Persona } from "../types/persona";

interface PersonaListProps {
  setPersonaToEdit: (p: Persona) => void;
  refreshKey: number;
}

const PersonaList: React.FC<PersonaListProps> = ({ setPersonaToEdit, refreshKey }) => {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPersonas = () => {
    setLoading(true);
    client
      .request<{ allPersonas: Persona[] }>(GET_PERSONAS)
      .then((data) => {
        setPersonas(data.allPersonas);
        setLoading(false);
      })
      .catch((err: any) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPersonas();
  }, [refreshKey]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Estás seguro de eliminar esta persona?")) return;
    try {
      await client.request(DELETE_PERSONA, { id });
      setPersonas(personas.filter((p) => p.id !== id));
    } catch (err: any) {
      alert("Error al eliminar persona: " + err.message);
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Lista de Personas</h2>
      <ul>
        {personas.map((p) => (
          <li key={p.id}>
            {p.nombre} {p.apellidoPaterno} {p.apellidoMaterno} - {p.edad} años - {p.email} - {p.telefono}
            <button onClick={() => handleDelete(p.id)} style={{ marginLeft: "10px" }}>Eliminar</button>
            <button onClick={() => setPersonaToEdit(p)} style={{ marginLeft: "5px" }}>Editar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PersonaList;

