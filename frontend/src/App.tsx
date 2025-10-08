import React, { useState } from "react";
import PersonaForm from "./components/personaForm";
import PersonaList from "./components/personaList";
import type { Persona } from "./types/persona";

const App: React.FC = () => {
  const [refresh, setRefresh] = useState(0);
  const [personaToEdit, setPersonaToEdit] = useState<Persona | null>(null);

  const reloadList = () => setRefresh((prev) => prev + 1);

  return (
    <div>
      <h1>CRUD Personas</h1>
      <PersonaForm personaToEdit={personaToEdit} onSaved={() => { reloadList(); setPersonaToEdit(null); }} />
      <PersonaList setPersonaToEdit={setPersonaToEdit} refreshKey={refresh} />
    </div>
  );
};

export default App;

