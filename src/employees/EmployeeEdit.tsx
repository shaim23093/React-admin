import {
    Edit,
    SimpleForm,
    TextInput,
    SelectInput,
    NumberInput,
    BooleanInput,
    required,
    minValue,
    email,
    useRecordContext,
  } from "react-admin";
  
  // Composant titre qui affiche "Modifier : Prénom Nom"
  const EmployeeTitle = () => {
    const record = useRecordContext();
    // useRecordContext() retourne undefined tant que les données ne sont pas chargées
    if (!record) return <span>Modifier un employé</span>;
    return <span>Modifier : {record.firstname} {record.lastname}</span>;
  };
  
  export const EmployeeEdit = () => (
    <Edit title={<EmployeeTitle />}>
      <SimpleForm>
        <TextInput
          source="firstname"
          label="Prénom"
          validate={[required()]}
        />
        <TextInput
          source="lastname"
          label="Nom"
          validate={[required()]}
        />
        <TextInput
          source="email"
          label="Email"
          validate={[required(), email()]}
        />
        <SelectInput
          source="department"
          label="Département"
          validate={[required()]}
          choices={[
            { id: "Informatique", name: "Informatique" },
            { id: "Marketing",    name: "Marketing"    },
            { id: "RH",           name: "RH"           },
            { id: "Finance",      name: "Finance"      },
          ]}
        />
        <NumberInput
          source="salary"
          label="Salaire (€)"
          validate={[required(), minValue(1500, "Le salaire minimum est 1500 €")]}
        />
        <BooleanInput source="active" label="Actif" />
      </SimpleForm>
    </Edit>
  );