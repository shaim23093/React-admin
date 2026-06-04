import {
  List,
  Datagrid,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  SearchInput,
  SelectInput,
  EditButton,
  DeleteButton,
} from "react-admin";

// Définition des filtres : recherche texte + filtre département
const employeeFilters = [
  <SearchInput source="q" alwaysOn />,
  <SelectInput
    source="department"
    label="Département"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing",    name: "Marketing"    },
      { id: "RH",           name: "RH"           },
      { id: "Finance",      name: "Finance"      },
    ]}
  />,
];

export const EmployeeList = () => (
  <List
    filters={employeeFilters}
    perPage={5}              // 5 employés par page
  >
    <Datagrid rowClick="show">   {/* clic sur ligne → page détail */}
      <TextField   source="firstname"  label="Prénom"      />
      <TextField   source="lastname"   label="Nom"         />
      <EmailField  source="email"      label="Email"       />
      <TextField   source="department" label="Département" />
      <NumberField
        source="salary"
        label="Salaire"
        options={{ style: "currency", currency: "EUR" }}
      />
      <BooleanField source="active" label="Actif" />
      <EditButton   />
      <DeleteButton />
    </Datagrid>
  </List>
);