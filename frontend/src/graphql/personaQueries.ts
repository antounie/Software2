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
