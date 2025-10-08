// src/graphql/client.ts
import { GraphQLClient } from "graphql-request";

// Reemplaza la URL con la de tu backend Django
export const client = new GraphQLClient("http://127.0.0.1:8000/graphql/");
