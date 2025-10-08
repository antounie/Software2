import graphene
from graphene_django import DjangoObjectType
from persona.models import Persona

# --------------------------
# Tipo GraphQL basado en Persona
# --------------------------
class PersonaType(DjangoObjectType):
    class Meta:
        model = Persona
        fields = (
            "id",
            "nombre",
            "apellido_paterno",
            "apellido_materno",
            "direccion",
            "edad",
            "email",
            "telefono",
        )

# --------------------------
# Queries
# --------------------------
class Query(graphene.ObjectType):
    all_personas = graphene.List(PersonaType)
    persona = graphene.Field(PersonaType, id=graphene.Int())

    def resolve_all_personas(root, info):
        return Persona.objects.all()

    def resolve_persona(root, info, id):
        try:
            return Persona.objects.get(pk=id)
        except Persona.DoesNotExist:
            return None

# --------------------------
# Mutations
# --------------------------
class CreatePersona(graphene.Mutation):
    class Arguments:
        nombre = graphene.String(required=True)
        apellido_paterno = graphene.String(required=True)
        apellido_materno = graphene.String(required=True)
        direccion = graphene.String(required=True)
        edad = graphene.Int(required=True)
        email = graphene.String(required=True)
        telefono = graphene.String()

    persona = graphene.Field(PersonaType)

    def mutate(root, info, nombre, apellido_paterno, apellido_materno, direccion, edad, email, telefono=None):
        persona = Persona(
            nombre=nombre,
            apellido_paterno=apellido_paterno,
            apellido_materno=apellido_materno,
            direccion=direccion,
            edad=edad,
            email=email,
            telefono=telefono
        )
        persona.save()
        return CreatePersona(persona=persona)

class UpdatePersona(graphene.Mutation):
    class Arguments:
        id = graphene.ID(required=True)
        nombre = graphene.String()
        apellido_paterno = graphene.String()
        apellido_materno = graphene.String()
        direccion = graphene.String()
        edad = graphene.Int()
        email = graphene.String()
        telefono = graphene.String()

    persona = graphene.Field(PersonaType)

    def mutate(root, info, id, **kwargs):
        try:
            persona = Persona.objects.get(pk=id)
            for key, value in kwargs.items():
                if value is not None:
                    setattr(persona, key, value)
            persona.save()
            return UpdatePersona(persona=persona)
        except Persona.DoesNotExist:
            return UpdatePersona(persona=None)

class DeletePersona(graphene.Mutation):
    class Arguments:
        id = graphene.ID(required=True)

    ok = graphene.Boolean()

    def mutate(root, info, id):
        try:
            persona = Persona.objects.get(pk=id)
            persona.delete()
            return DeletePersona(ok=True)
        except Persona.DoesNotExist:
            return DeletePersona(ok=False)

class Mutation(graphene.ObjectType):
    create_persona = CreatePersona.Field()
    update_persona = UpdatePersona.Field()
    delete_persona = DeletePersona.Field()

# --------------------------
# Schema final
# --------------------------
schema = graphene.Schema(query=Query, mutation=Mutation)

